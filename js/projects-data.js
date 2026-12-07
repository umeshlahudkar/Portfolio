/*
  All project content lives here. Edit this file to change the cards on the
  home page and the text on each project page.

  Fields
    slug      used in the page address: project.html?p=<slug>
    group     "professional" (made at a company) or "personal" (my own projects)
    kind      small label above the title
    cover     1 image = single picture, 2+ images = side-by-side strip (card only)
    hero      optional wide image shown at the top of the project page
    worked    list for "What I worked on". Each item is a plain sentence, or { title, text } to explain
              what was built, how, and why it matters (DRAFTED by Claude from the work lists and tech stack:
              review every { title, text } item for accuracy before publishing)
    gallery   screenshots shown on the project page
    galleryTitle  optional heading for the gallery (default "Screenshots")
    shotRatio optional "width / height" of the gallery images, e.g. "405 / 720" (stops the row jumping while images load; only use when all shots share one shape)
    video     optional YouTube video id; when set, the player is the main visual (instead of hero)
    soon      optional text for a disabled, dashed label (use only while a game is unpublished)

  Button labels: "Google Play" and "App Store" (stores), "Source code" (GitHub).
  The first link is the solid button only when it is a store link or a playable build; everything else uses line: true.

  REVIEW: the "worked" lists for Connect Path and Checkers King combine your resume
  (Free Flow and Checkers) with features visible in the store screenshots.
  Please check they match what you built.
*/
window.PROJECTS = [
  {
    slug: "faug-domination",
    group: "professional",
    video: "_E0ss1Tu01M",
    kind: "Dot9 Games",
    title: "FAU-G: Domination",
    tagline: "Multiplayer FPS with 4v4 team deathmatch, social features and live-ops.",
    icon: "assets/games/faug-domination/icon.png",
    cover: ["assets/games/faug-domination/shot-3.jpg"],
    hero: "assets/games/faug-domination/shot-3.jpg",
    gallery: [1, 2, 4, 5, 6, 7].map(function (n) {
      return "assets/games/faug-domination/shot-" + n + ([2, 4, 5, 6].indexOf(n) >= 0 ? ".jpg" : ".png");
    }),
    role: "Game Programmer",
    company: "Dot9 Games",
    period: "Jul 2024 – Present",
    status: "Live on Google Play and App Store",
    stack: ["Unity 3D", "Photon", "Photon Chat", "PlayFab", "Asset Bundles", "Play Asset Delivery", "Unity Profiler"],
    overview: [
      "FAU-G: Domination is a fast-paced online multiplayer shooter for mobile, with 4v4 team deathmatch, a roster of characters and regular content updates.",
      "I joined the team in July 2024 and work on gameplay systems, social features, live-ops, content delivery and performance optimization."
    ],
    worked: [
      "Built gameplay features: Third-Person Mode, Spectator Mode, power-ups including the Proximity Mine, and an item pickup and drop system for guns and ammo.",
      "Built the in-match interface: the minimap and customizable controls.",
      {
        title: "Social features with Photon Chat and PlayFab",
        text: "Add Friend, Block, Game Invites and Chat. Photon Chat carries the real-time messages and PlayFab stores the data that has to persist, such as friend and block lists, so players can add friends, block users, invite friends to a match and chat without leaving the game."
      },
      {
        title: "Progression and live-ops on PlayFab data",
        text: "Daily Login Rewards, Spin Wheel and Missions. Reward and mission data and each player's progress live in PlayFab, and the screens read and update it instead of using hard-coded values, so players keep their progress and the team can adjust the features."
      },
      "Own the Player Inventory and Loadout system and the character animations.",
      {
        title: "Rendering optimization: fewer draw calls",
        text: "Cut the number of draw calls, the instructions the CPU sends to the GPU each frame, with three changes. Objects that never move are marked static so they can be batched together. GPU instancing draws repeated objects in a single call. Sprites are packed into sprite atlases so many images share one texture. Fewer draw calls means less CPU work per frame and a steadier frame rate on mobile devices."
      },
      {
        title: "Memory optimization: 28% less memory",
        text: "Reduced memory use by 28% by moving content into an Asset Bundle flow so assets are loaded on demand instead of all at once and unloaded when they are no longer needed, compressing assets, and removing direct references from the scene. A direct reference makes Unity load that asset together with the scene, so removing them stops unused assets from sitting in memory. The result is a smaller memory footprint during a match."
      },
      {
        title: "CPU optimization: profiling, pooling, caching and fewer allocations",
        text: "Used the Unity Profiler to find what caused frame spikes, then fixed those causes instead of guessing. I added object pooling, so objects that are created often are reused instead of being created and destroyed during a match. I cached references instead of looking them up again and again, and reduced memory allocations so the garbage collector runs less often, which reduces hitches. I also moved a lot of logic out of Update that did not need to be checked every frame, so that work now runs only when it is needed. Together this cut the CPU work done each frame, reduced spikes and improved FPS."
      },
      {
        title: "Asset Bundle and Play Asset Delivery workflow",
        text: "I own how content is packed into Asset Bundles and delivered through Play Asset Delivery, so content can arrive in parts. That keeps the first install lighter and regular content updates practical."
      }
    ],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.dotnine.faug" },
      { label: "App Store", url: "https://apps.apple.com/in/app/fau-g-domination-mp-season-4/id6741766030" }
    ]
  },

  {
    slug: "bajrangbali-run",
    group: "professional",
    kind: "Dot9 Games",
    title: "Hanuman Ansh: Bajrangbali Run",
    tagline: "Endless runner with divine boosters, daily rewards and a leaderboard.",
    icon: "assets/games/bajrangbali-run/icon.webp",
    cover: [
      "assets/games/bajrangbali-run/shot-1.webp",
      "assets/games/bajrangbali-run/shot-2.webp",
      "assets/games/bajrangbali-run/shot-3.webp"
    ],
    hero: null,
    gallery: [1, 2, 3, 4, 5, 6].map(function (n) { return "assets/games/bajrangbali-run/shot-" + n + ".webp"; }),
    shotRatio: "608 / 1080",
    role: "Game Programmer",
    company: "Dot9 Games",
    status: "Live on Google Play and App Store",
    stack: ["Unity", "Firebase Analytics", "Firebase Cloud Messaging", "Google Play Games", "Apple Game Center", "In-App Purchases", "AdMob", "I2 Localization", "DOTween"],
    overview: [
      "Hanuman Ansh: Bajrangbali Run is an endless runner inspired by the life of Neem Karoli Baba and the film Hanuman Ansh. You run through jungle and desert worlds, swipe to switch lanes, jump and slide past obstacles, and collect Ram beads. Along the way you serve devotees in the Seva Lane, use boosters such as Flight, Growth, Magnet and Shield, unlock outfits, complete missions and climb a leaderboard.",
      "I built it at Dot9 Games, where I worked on obstacle spawning, the boosters, the client-side authentication system, analytics and push notifications, in-app purchases and ads, localization, the daily login system, sound effects, and the effects for collecting coins and boosters."
    ],
    worked: [
      "Built obstacle spawning, which places obstacles along the lanes as the player runs.",
      "Built multiple boosters that change how a run plays: Flight, Growth, Magnet and Shield.",
      "Built the UI effects for collecting coins and boosters, using DOTween for some of the effects.",
      {
        title: "Client-side authentication for Android and iOS",
        text: "Players can sign in with Google Play Games or Apple Game Center, or with a Google or Apple account, which covers both platforms."
      },
      "Integrated Firebase Analytics to track how players use the game.",
      "Set up push notifications with Firebase Cloud Messaging (FCM).",
      "Implemented In-App Purchases for the shop items, and AdMob interstitial and rewarded ads.",
      "Worked on localization (English, Hindi) with I2 Localization, the daily login system and sound effects."
    ],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.dotnine.runoffaith" },
      { label: "App Store", url: "https://apps.apple.com/in/app/hanuman-ansh-bajrangbali-run/id6821934595" }
    ]
  },

  {
    slug: "chapter26",
    group: "professional",
    kind: "Dot9 Games",
    title: "Chapter26",
    tagline: "A multi-game app with card, board and casual games.",
    icon: "assets/games/chapter26/icon.png",
    cover: [
      "assets/games/chapter26/shot-1.png",
      "assets/games/chapter26/shot-2.png",
      "assets/games/chapter26/shot-3.png"
    ],
    hero: null,
    gallery: [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return "assets/games/chapter26/shot-" + n + ".png"; }),
    shotRatio: "333 / 720",
    role: "Game Programmer",
    company: "Dot9 Games",
    period: "Jul 2024 – Present",
    status: "Live on Google Play and App Store",
    stack: ["Unity", "Photon Chat", "In-App Purchases", "AdMob", "I2 Localization", "DOTween"],
    overview: [
      "Chapter26 is one app with many games, including Baloot, Carrom and Ludo, plus a leaderboard, daily rewards, a store and passes.",
      "I developed several of its mini-games and worked on localization, sign-in, rewards, the shop, ads, UI animation and sound effects."
    ],
    worked: [
      {
        title: "Mini-games: Soccer, Jackaroo and Brick Breaker",
        text: "Built each as a self-contained game that plugs into the app's shared systems, such as rewards, in-app purchases and ads."
      },
      "Implemented In-App Purchases for the shop items and game cosmetics, and AdMob ads.",
      {
        title: "Google and Apple sign-in",
        text: "Built the authentication system that lets players sign in with their Google or Apple account."
      },
      "Built the daily login system, Spin Wheel and Leaderboard.",
      "Integrated Photon Chat for real-time chat between users.",
      {
        title: "Localization (English, Arabic) with I2 Localization",
        text: "Text is looked up by key for the player's chosen language instead of being typed into each screen, so adding or fixing a language means changing data, not every screen."
      },
      "Built UI animation with the DOTween plugin.",
      "Worked on sound effects."
    ],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.alsaqeefa.playnation" },
      { label: "App Store", url: "https://apps.apple.com/ae/app/chapter26/id6779216920" }
    ]
  },

  {
    slug: "blockomania",
    group: "professional",
    video: "rusPpD46-bw",
    kind: "Frolicode Games",
    title: "Blockomania",
    tagline: "2D puzzle game with a level mode and a custom level editor.",
    icon: "assets/games/blockomania/icon-options/icon-2.png",
    cover: [
      "assets/games/blockomania/store-1.jpg",
      "assets/games/blockomania/store-2.jpg",
      "assets/games/blockomania/store-6.jpg"
    ],
    hero: "assets/games/blockomania/art-title.jpg",
    galleryTitle: "Screenshots",
    gallery: ["ui-title.jpg", "store-1.jpg", "store-2.jpg", "store-3.jpg", "store-4.jpg", "store-5.jpg", "store-6.jpg", "store-7.jpg", "store-8.jpg", "ui-levels.jpg", "ui-shop.jpg"].map(function (f) {
      return "assets/games/blockomania/" + f;
    }),
    role: "Unity Game Developer",
    company: "Frolicode Games",
    period: "Sep 2022 – Jun 2024",
    status: null,
    stack: ["Unity 2D", "Scriptable Objects", "In-App Purchases", "Ads", "Unity Analytics", "Sprite animation"],
    overview: [
      "Blockomania is a colourful block puzzle game with several modes: Classic, Level, Time, Bomb and Advance. In Level mode each stage sets a goal, such as collecting items on the board, using the blocks you are given.",
      "I built it at Frolicode Games, where I worked on the level mode and level editor, the power-ups and special pieces, the theme system, in-app purchases, ads and Unity Analytics."
    ],
    worked: [
      {
        title: "Level mode and a custom level editor",
        text: "The editor stores each level's data in a Scriptable Object and Level mode loads its stages from that data, so new levels can be created and adjusted without changing code."
      },
      {
        title: "Power-ups and special pieces",
        text: "Conveyors, a jewel machine, blockers, bubbles, birds and a plane. Each has its own behaviour and sprite animation on top of the shared board logic, which adds variety to level goals."
      },
      "Implemented the theme system.",
      "Integrated In-App Purchases, ads and Unity Analytics."
    ],
    links: []
  },

  {
    slug: "projectile-archery",
    group: "professional",
    video: "woN9lhuQ_bQ",
    kind: "Frolicode Games",
    title: "Projectile: Archery",
    tagline: "2D turn-based multiplayer archery game with an AI bot.",
    icon: "assets/games/projectile-archery/icon.png",
    cover: ["assets/games/projectile-archery/key-art.jpg"],
    hero: "assets/games/projectile-archery/key-art.jpg",
    galleryTitle: "Gameplay",
    gallery: [
      "assets/games/projectile-archery/gameplay-1.jpg",
      "assets/games/projectile-archery/gameplay-2.jpg"
    ],
    shotRatio: "1280 / 584",
    role: "Unity Game Developer",
    company: "Frolicode Games",
    period: "Sep 2022 – Jun 2024",
    status: null,
    stack: ["Unity 2D", "Photon PUN2", "AdMob", "In-App Purchases", "JSON save system"],
    overview: [
      "Projectile: Archery is a two-player duel game. Each match is a turn-based fight across a different arena, where you aim and throw weapons, from bows and arrows to spears, axes and missile launchers, to take down your opponent. You can bet coins on the outcome.",
      "I built it at Frolicode Games, where I worked on the gameplay (aiming and shooting with animation, and the AI bot), the multiplayer with Photon PUN2, saving, ads, and in-app purchases for the shop."
    ],
    worked: [
      {
        title: "Gameplay: aiming and shooting with animation",
        text: "One aiming and shooting system, with animation, is shared by the bows, spears, axes and missile launchers, and each weapon changes how it behaves. That keeps turns consistent and makes new weapons easy to add."
      },
      {
        title: "AI bot opponent",
        text: "The bot works out its aim and shot each turn using the same aiming and shooting as the player, so a full match can be played solo."
      },
      "Implemented the multiplayer version of the gameplay using Photon PUN2.",
      {
        title: "JSON save system",
        text: "Saves coins and progress to the device and loads them at start, so players keep their progress between sessions."
      },
      "Integrated AdMob ads (rewarded and interstitial) and In-App Purchases for the shop."
    ],
    links: []
  },

  {
    slug: "connect-path",
    group: "personal",
    kind: "Personal · Released",
    title: "Connect Path",
    tagline: "A relaxing connect-the-dots puzzle with a daily challenge.",
    icon: "assets/games/connect-path/icon.png",
    cover: [
      "assets/games/connect-path/shot-5.png",
      "assets/games/connect-path/shot-1.png",
      "assets/games/connect-path/shot-12.png"
    ],
    hero: null,
    gallery: [5, 1, 12, 2, 3, 4, 6, 7, 8].map(function (n) { return "assets/games/connect-path/shot-" + n + ".png"; }),
    shotRatio: "405 / 720",
    role: "Designer and developer",
    company: "Personal project",
    status: "Live on Google Play",
    stack: ["Unity 2D", "Scriptable Objects", "Object pooling", "AdMob", "Firebase Analytics", "Crashlytics"],
    overview: [
      "Connect Path is a calm logic puzzle. You drag from a dot to the dot of the same colour to draw a path, connect every pair, and fill every cell on the board. Paths can't cross or overlap.",
      "Boards start small and easy and grow into bigger, trickier grids. There are three modes: Classic, Advanced, which adds blocked cells, walls, one-way tiles, checkpoints and bridges, and a Daily Challenge with a new puzzle every day.",
      "I built it on my own in my free time, handling everything from the design to the finished, released game."
    ],
    worked: [
      "Built the core puzzle: drag to draw a path between matching dots, with no crossing or overlapping, and a rule that every cell must be filled.",
      {
        title: "Levels as Scriptable Objects",
        text: "Each level is data rather than code, so new levels can be added without changing code. Object pooling for the path pieces keeps drawing smooth."
      },
      "Built configurable grid sizes from 5x5 to 9x9.",
      "Built level progression with a live cell-fill progress bar and previous and next level navigation.",
      {
        title: "Advanced mode",
        text: "Added blocked cells, walls, one-way tiles, checkpoints and bridges, so the same drag-to-connect idea gets new rules and harder puzzles."
      },
      "Added a hint system with a limited hint count per player.",
      "Tracked each player's progress for every board size.",
      {
        title: "Daily challenge",
        text: "Built with a monthly calendar and a fresh board each day, so there is a new puzzle every day and a clear history of past days. A monthly ring fills up as the player solves the daily puzzles."
      },
      "Added sound, music and vibration that players can switch on or off.",
      "Integrated AdMob ads.",
      "Integrated Firebase Analytics and Crashlytics.",
      "Handled the whole project on my own: game design, screen design, development, and publishing on Google Play."
    ],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.PlayEasy.ConnectPath" }
    ]
  },

  {
    slug: "checkers-king",
    group: "personal",
    kind: "Personal · Released",
    title: "Checkers King",
    tagline: "Checkers with 8 rule variants: play online, vs a bot, or with friends.",
    icon: "assets/games/checkers-king/icon.png",
    cover: [
      "assets/games/checkers-king/home.webp",
      "assets/games/checkers-king/gameplay.webp",
      "assets/games/checkers-king/setup-american.png"
    ],
    hero: "assets/games/checkers-king/feature.png",
    gallery: [
      "assets/games/checkers-king/home.webp",
      "assets/games/checkers-king/gameplay.webp",
      "assets/games/checkers-king/setup-american.png",
      "assets/games/checkers-king/setup-international.png",
      "assets/games/checkers-king/rules.webp"
    ],
    shotRatio: "1080 / 1920",
    role: "Designer and developer",
    company: "Personal project",
    status: "Live on Google Play",
    stack: ["Unity 2D", "Photon PUN2", "Crashlytics"],
    overview: [
      "Checkers King is a checkers game with eight rule variants, including American (8x8 board, 12 pieces, short kings) and International (10x10 board, 20 pieces, flying kings).",
      "There are four modes: Play Online against a random opponent, Vs Bot for offline practice on three difficulty levels, Friends using a room code, and Pass & Play on one device.",
      "I built it on my own in my free time, handling everything from the design to the finished, released game.",
      "It grew out of my earlier Checkers project, with its source code on GitHub."
    ],
    worked: [
      {
        title: "Online matchmaking with Photon PUN2",
        text: "Players are paired with a random opponent, or play a friend using a room code. Both devices apply moves through the same rule code, so the board stays the same for both players."
      },
      "Built the offline modes: player vs computer (easy, medium and hard) and pass and play on one device.",
      {
        title: "Eight rule variants from one game",
        text: "Board size, piece count, short or flying kings and any-capture or longest-capture are settings that the move and capture logic reads, instead of separate code per variant. A new variant is mostly a new set of settings."
      },
      "Saved the player profile and coin data between sessions.",
      "Added hints, undo, restart and an in-game rules screen for each variant.",
      "Integrated Crashlytics for crash reporting.",
      "Designed the interface, from the home screen to match setup.",
      "Handled the whole project on my own: game design, interface design, development, and publishing on Google Play."
    ],
    links: [
      { label: "Source code", url: "https://github.com/umeshlahudkar/Checkers", line: true }
    ]
    // TODO: add the Google Play link as the first entry in links (a normal solid button), like Connect Path:
    // { label: "Google Play", url: "https://play.google.com/store/apps/details?id=<package name>" }
  }
];
