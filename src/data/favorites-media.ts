export type FavoriteMediaWatchLink = {
  /** e.g. Netflix, Crunchyroll, Disney+ Hotstar */
  label: string;
  url: string;
};

export type FavoriteMediaItem = {
  title: string;
  year: number;
  director: string;
  poster: string;
  watch?: FavoriteMediaWatchLink[];
};

export type FavoriteMediaCategory = {
  category: string;
  creditLabel: "Director" | "Creator";
  items: FavoriteMediaItem[];
};

export const FAVORITE_MEDIA: FavoriteMediaCategory[] = [
  {
    category: "Movies",
    creditLabel: "Director",
    items: [
      {
        title: "The Shawshank Redemption",
        year: 1994,
        director: "Frank Darabont",
        poster: "/favourites/the-shawshank-redemption.png",
        watch: [
          {
            label: "Netflix",
            url: "https://www.netflix.com/title/70005379",
          },
        ],
      },
      {
        title: "Avengers: Infinity War",
        year: 2018,
        director: "Anthony & Joe Russo",
        poster: "/favourites/infinity-war.png",
        watch: [
          {
            label: "Disney+ Hotstar",
            url: "https://www.hotstar.com/in/movies/avengers-infinity-war/1260013557",
          },
          {
            label: "Netflix",
            url: "https://www.netflix.com/title/80219127",
          },
        ],
      },
      {
        title: "Spider-Man: Across the Spider-Verse",
        year: 2023,
        director: "Joaquim Dos Santos, Kemp Powers & Justin K. Thompson",
        poster: "/favourites/spider-man.png",
        watch: [
          {
            label: "Netflix",
            url: "https://www.netflix.com/title/81467270",
          },
        ],
      },
    ],
  },
  {
    category: "Series",
    creditLabel: "Creator",
    items: [
      {
        title: "Breaking Bad",
        year: 2008,
        director: "Vince Gilligan",
        poster: "/favourites/breaking-bad.png",
        watch: [
          {
            label: "Netflix",
            url: "https://www.netflix.com/title/70143836",
          },
        ],
      },
    ],
  },
  {
    category: "Anime",
    creditLabel: "Director",
    items: [
      {
        title: "Demon Slayer",
        year: 2019,
        director: "Haruo Sotozaki",
        poster: "/favourites/demon-slayer.png",
        watch: [
          {
            label: "Crunchyroll",
            url: "https://www.crunchyroll.com/series/GY5P48XEY/demon-slayer-kimetsu-no-yaiba",
          },
          {
            label: "Netflix",
            url: "https://www.netflix.com/title/81091393",
          },
        ],
      },
    ],
  },
];
