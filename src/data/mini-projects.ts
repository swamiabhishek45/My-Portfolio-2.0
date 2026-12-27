/**
 * Side / mini projects (sourced from GitHub, excluding featured portfolio entries).
 * Repo: https://github.com/swamiabhishek45
 */
export interface MiniProject {
  name: string;
  year: number;
  description: string;
  github: string;
}

/** Slugs featured on the main project grid — excluded from this list. */
const FEATURED_REPO_NAMES = new Set([
  "OpenBook",
  "Kikoyu-Agent-SDK",
  "Postly",
  "SplitX",
  "pollution-pulse2",
  "My-Portfolio-2.0",
]);

const GITHUB_USER = "swamiabhishek45";

function ghRepo(repo: string): string {
  return `https://github.com/${GITHUB_USER}/${repo}`;
}

/** Curated from public GitHub repos (newest first). */
export const miniProjects: MiniProject[] = [
  {
    name: "Swarm cursors skill",
    year: 2026,
    description:
      "Claude skill: a swarm of multiplayer cursors rebuilds your page live (effect by Joel Califa).",
    github: ghRepo("swarm-cursors-skill"),
  },
  {
    name: "Android Control MCP Server",
    year: 2026,
    description:
      "MCP server for automating and inspecting Android devices from AI clients.",
    github: ghRepo("Android-Control-MCP-Server"),
  },
  {
    name: "MemEngine",
    year: 2026,
    description:
      "Self-improving long-term memory for AI: extracts, reconciles, and updates factual and episodic memories across chat sessions.",
    github: ghRepo("MemEngine"),
  },
  {
    name: "Catalyst",
    year: 2026,
    description:
      "AI productivity workspace blending docs, spatial canvas layouts, Kanban, and calendars.",
    github: ghRepo("Catalyst-AI-Productivity-App"),
  },
  {
    name: "Adv RAG Pipeline",
    year: 2026,
    description:
      "Next.js RAG over Udemy subtitles with hybrid retrieval, RRF, LangGraph CRAG, and guardrails.",
    github: ghRepo("Adv-RAG-Pipeline"),
  },
  {
    name: "ChaiGPT",
    year: 2026,
    description:
      "Full-stack ChatGPT-style app with streaming, tools, Clerk auth, Prisma, and web search.",
    github: ghRepo("ChaiGPT"),
  },
  {
    name: "Trading MCP server",
    year: 2026,
    description:
      "Trading bot MCP that can buy and sell stocks from Claude, Cursor, or other MCP clients.",
    github: ghRepo("my-first-mcp-server"),
  },
  {
    name: "PersonaAI",
    year: 2026,
    description: "Experiment in personalized AI personas and conversational UX.",
    github: ghRepo("PersonaAI"),
  },
  {
    name: "Self-consistency AI",
    year: 2026,
    description: "Explores self-consistency and ensemble patterns for more reliable LLM outputs.",
    github: ghRepo("self-consistency-ai"),
  },
  {
    name: "Customer support agent",
    year: 2026,
    description: "Agentic support workflow prototype for triage and grounded replies.",
    github: ghRepo("customer-support-agent"),
  },
  {
    name: "Auto Wiki",
    year: 2026,
    description: "Turns a codebase into browsable wiki-style documentation with AI.",
    github: ghRepo("auto-wiki"),
  },
  {
    name: "SkillMatch AI",
    year: 2025,
    description:
      "AI-assisted hiring platform for candidates and recruiters—not just another job board.",
    github: ghRepo("SkillMatch"),
  },
  {
    name: "Dev Fest",
    year: 2025,
    description: "The hub for every DevFest—events, resources, and community for developers.",
    github: ghRepo("dev-fest"),
  },
  {
    name: "Christmas cheer app",
    year: 2025,
    description: "Seasonal mini app for sharing holiday messages and cheer.",
    github: ghRepo("christmas-cheer-app"),
  },
  {
    name: "LiveDocs",
    year: 2024,
    description:
      "Real-time collaborative docs clone with Next.js, Liveblocks, and Tailwind CSS.",
    github: ghRepo("LiveDocs"),
  },
  {
    name: "Netlink",
    year: 2024,
    description:
      "Social platform built with Node.js, Express, MongoDB, and EJS.",
    github: ghRepo("netlink-Social-Media-App"),
  },
  {
    name: "Chat Bee",
    year: 2023,
    description:
      "Real-time chat with React, Node, Socket.io, and MongoDB.",
    github: ghRepo("Chat-Bee-Chat-App"),
  },
].filter((p) => {
  const repo = p.github.split("/").pop() ?? "";
  return !FEATURED_REPO_NAMES.has(repo);
});

export function getMiniProjects(): MiniProject[] {
  return [...miniProjects].sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
}