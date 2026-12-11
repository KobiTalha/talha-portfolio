export interface Favourite {
  title: string;
  take: string;
}

export interface FavouriteGroup {
  id: string;
  title: string;
  kind: string;
  items: Favourite[];
}

export const favouriteGroups: FavouriteGroup[] = [
  {
    id: "games",
    title: "games i like",
    kind: "game",
    items: [
      {
        title: "GTA V / GTA Online",
        take: "Heists with the KATHAL crew. Cayo Perico on repeat, Humane Labs when we feel brave.",
      },
      {
        title: "GTA VI",
        take: "The one I waited a decade for — now running on my Legion through the unofficial port.",
      },
      {
        title: "Assassin's Creed Mirage",
        take: "Stealth done right. Syndicate finished, Baghdad next on the list.",
      },
      {
        title: "Marvel's Spider-Man Remastered",
        take: "Swinging through New York never gets old.",
      },
      {
        title: "Cyberpunk 2077",
        take: "Night City at 2am hits different.",
      },
      {
        title: "Dead Island 2",
        take: "Dumb fun. Perfect zombie stress relief after a long lab day.",
      },
      {
        title: "Clash of Clans",
        take: "Town Hall 17. Still grinding, still raiding.",
      },
      {
        title: "Mobile Legends: Bang Bang",
        take: "Campus champions with Trojan Parasytes. Enough said.",
      },
    ],
  },
  {
    id: "anime-shows",
    title: "anime & shows i like",
    kind: "watch",
    items: [
      {
        title: "Jujutsu Kaisen",
        take: "Season 3, the Culling Game. Watched it the week it dropped.",
      },
      {
        title: "Fullmetal Alchemist: Brotherhood",
        take: "The gold standard. No notes.",
      },
      {
        title: "Hunter x Hunter",
        take: "The Chimera Ant arc broke me a little.",
      },
      {
        title: "Demon Slayer",
        take: "Ufotable carries every single fight.",
      },
      {
        title: "Solo Leveling",
        take: "Sung Jinwoo's glow-up is unmatched.",
      },
      {
        title: "Chainsaw Man",
        take: "Chaotic, bloody, weirdly emotional.",
      },
      {
        title: "Money Heist",
        take: "Bella Ciao still lives in my head rent-free.",
      },
      {
        title: "Berlin",
        take: "The Professor's brother steals every scene he's in.",
      },
    ],
  },
  {
    id: "music",
    title: "music on repeat",
    kind: "listen",
    items: [
      {
        title: "Ultra phonk / Brazilian montagem",
        take: "MONTAGEM tracks on repeat, ultra slowed. The gym and the late-night drives run on this.",
      },
      {
        title: "Kordhell",
        take: "Drift phonk. Windows down, volume up.",
      },
      {
        title: "MoonDeity",
        take: "Cowbell phonk for the 2am coding sessions.",
      },
    ],
  },
];

export const fewFacts: string[] = [
  "Won a campus Mobile Legends: Bang Bang championship with team Trojan Parasytes.",
  "Writes and performs Bengali fusion rap and poetry as #KobiTalha.",
  "Owns a pet cat who holds down the home office.",
  "Rides motorcycles around Dhaka whenever the city lets him.",
  "Final-year CSE student at AIUB, deep into web technology and machine learning.",
];
