import { formatActiveSeconds } from "@/lib/format-active-time";
import { getRedis } from "@/lib/agent/redis";

export type WakaTimeStatus = {
  configured: boolean;
  status: "coding" | "idle";
  editor: string | null;
  project: string | null;
  language: string | null;
  lastActive: string | null;
  activeTimeToday: string | null;
  /** Raw seconds from WakaTime (for live UI extrapolation while coding). */
  activeSecondsToday: number | null;
  /** Server ms timestamp when this payload was built. */
  polledAt: number;
};

/*
 * WakaTime API keys can no longer read /users/current (last heartbeat, last
 * plugin) — those need an OAuth token. The one endpoint a key can still read is
 * /users/current/status_bar/today, which gives today's totals per editor,
 * project and language. We detect "coding right now" by remembering the last
 * snapshot: if today's total grew, there was fresh activity, and the editor /
 * project / language whose time grew the most is the one in use.
 */

const STATUS_BAR_URL =
  "https://wakatime.com/api/v1/users/current/status_bar/today";
/** Treat as coding if activity was seen within this window. WakaTime's status
 * bar cache lags a few minutes behind heartbeats, so keep this generous. */
const CODING_WINDOW_MS = 10 * 60 * 1000;
/** A previous snapshot older than this can't tell us *when* the growth happened. */
const STALE_SNAPSHOT_MS = 30 * 60 * 1000;
const SNAPSHOT_KEY = "wakatime:snapshot";

type Item = { name?: string; total_seconds?: number };
type StatusBarData = {
  grand_total?: { total_seconds?: number; text?: string };
  range?: { date?: string };
  editors?: Item[];
  projects?: Item[];
  languages?: Item[];
};
type StatusBarResponse = { cached_at?: string; data?: StatusBarData };

type Breakdown = Record<string, number>;
type Snapshot = {
  date: string;
  total: number;
  editors: Breakdown;
  projects: Breakdown;
  languages: Breakdown;
  seenAt: number;
  /** ms timestamp of the most recent detected activity */
  activeAt: number | null;
  editor: string | null;
  project: string | null;
  language: string | null;
};

let memorySnapshot: Snapshot | null = null;

async function loadSnapshot(): Promise<Snapshot | null> {
  const redis = getRedis();
  if (!redis) return memorySnapshot;
  try {
    return (await redis.get<Snapshot>(SNAPSHOT_KEY)) ?? null;
  } catch {
    return memorySnapshot;
  }
}

async function saveSnapshot(s: Snapshot) {
  memorySnapshot = s;
  const redis = getRedis();
  if (!redis) return;
  try {
    await redis.set(SNAPSHOT_KEY, s, { ex: 60 * 60 * 48 });
  } catch {
    /* memory fallback already set */
  }
}

function toBreakdown(items: Item[] | undefined): Breakdown {
  const out: Breakdown = {};
  for (const it of items ?? []) {
    if (it.name) out[it.name] = it.total_seconds ?? 0;
  }
  return out;
}

/** Name whose seconds grew the most vs. the previous breakdown (or the biggest overall). */
function pickGrowing(now: Breakdown, prev: Breakdown | null): string | null {
  let best: string | null = null;
  let bestDelta = 0;
  for (const [name, secs] of Object.entries(now)) {
    const delta = secs - (prev?.[name] ?? 0);
    if (delta > bestDelta) {
      bestDelta = delta;
      best = name;
    }
  }
  return best;
}

function topOf(b: Breakdown): string | null {
  let best: string | null = null;
  for (const [name, secs] of Object.entries(b)) {
    if (best === null || secs > b[best]) best = name;
  }
  return best;
}

function empty(configured: boolean, polledAt: number): WakaTimeStatus {
  return {
    configured,
    status: "idle",
    editor: null,
    project: null,
    language: null,
    lastActive: null,
    activeTimeToday: null,
    activeSecondsToday: null,
    polledAt,
  };
}

export async function getWakaTimeToday(): Promise<WakaTimeStatus> {
  const polledAt = Date.now();
  const key = process.env.WAKATIME_API_KEY;
  if (!key) return empty(false, polledAt);

  try {
    const res = await fetch(STATUS_BAR_URL, {
      headers: {
        Authorization: `Basic ${Buffer.from(`${key}:`).toString("base64")}`,
      },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`WakaTime status_bar ${res.status}`);
    const json = (await res.json()) as StatusBarResponse;
    const data = json.data;
    if (!data) throw new Error("No WakaTime data");

    const total = data.grand_total?.total_seconds ?? 0;
    const date = data.range?.date ?? new Date().toISOString().slice(0, 10);
    const editors = toBreakdown(data.editors);
    const projects = toBreakdown(data.projects);
    const languages = toBreakdown(data.languages);
    const cachedAt = json.cached_at ? Date.parse(json.cached_at) : NaN;

    const prevRaw = await loadSnapshot();
    // A new day resets the totals — compare against zero instead.
    const prev = prevRaw && prevRaw.date === date ? prevRaw : null;

    let activeAt = prevRaw?.activeAt ?? null;
    let editor = prevRaw?.editor ?? null;
    let project = prevRaw?.project ?? null;
    let language = prevRaw?.language ?? null;

    const grew = total > (prev?.total ?? 0) + 1;
    if (grew) {
      const freshPrev = prev && polledAt - prev.seenAt <= STALE_SNAPSHOT_MS;
      // If we last looked long ago we don't know when the growth happened;
      // WakaTime's cache timestamp is the best upper bound we have.
      activeAt = freshPrev
        ? polledAt
        : Number.isFinite(cachedAt)
          ? Math.min(polledAt, cachedAt)
          : polledAt;
      editor = pickGrowing(editors, prev?.editors ?? null) ?? editor;
      project = pickGrowing(projects, prev?.projects ?? null) ?? project;
      language = pickGrowing(languages, prev?.languages ?? null) ?? language;
    }

    editor ??= topOf(editors);
    project ??= topOf(projects);
    language ??= topOf(languages);

    // Only write when something changed, or to refresh seenAt.
    if (grew || !prev || polledAt - prev.seenAt > 60_000) {
      await saveSnapshot({
        date,
        total,
        editors,
        projects,
        languages,
        seenAt: polledAt,
        activeAt,
        editor,
        project,
        language,
      });
    }

    const isCoding = activeAt !== null && polledAt - activeAt <= CODING_WINDOW_MS;

    return {
      configured: true,
      status: isCoding ? "coding" : "idle",
      editor,
      project,
      language,
      lastActive: activeAt ? new Date(activeAt).toISOString() : null,
      activeTimeToday: data.grand_total?.text?.trim() || formatActiveSeconds(total),
      activeSecondsToday: total,
      polledAt,
    };
  } catch {
    return empty(true, polledAt);
  }
}
