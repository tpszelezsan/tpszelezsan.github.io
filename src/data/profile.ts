// Single source of truth for the site's content, merged from Tamas's CVs (Nov–Dec 2026).
// Optional `review` fields mark facts still to confirm with Tamas; the UI never renders them.

export type Accent =
  "tomato" | "violet" | "lime" | "sky" | "sun" | "pink" | "mint" | "orange";

export type ExperienceKind = "full-time" | "contract" | "earlier";

export type Platform =
  | "Android"
  | "iOS"
  | "Web"
  | "Wear OS"
  | "Android Auto"
  | "Android TV"
  | "Tablet"
  | "Kiosk";

export interface Link {
  label: string;
  url: string;
}

export interface Role {
  title: string;
  team?: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  highlights: string[];
}

export interface Experience {
  id: string;
  company: string;
  companyNote?: string;
  location: string;
  kind: ExperienceKind;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  summary: string;
  roles: Role[];
  tech: string[];
  apps: string[]; // App slugs
  accent: Accent;
  review?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Feature {
  title: string;
  body: string;
}

export interface Screenshot {
  src: string; // path under public/, e.g. /apps/pocket-casts/phone-1.webp
  alt: string;
  device: "phone" | "tv";
}

export interface App {
  slug: string;
  name: string;
  tagline: string;
  experienceId: string | null;
  client?: string;
  period: string;
  platforms: Platform[];
  role: string;
  status?: string;
  summary: string;
  context: string;
  built: string[];
  features: Feature[];
  stats: Stat[];
  tech: string[];
  links: Link[];
  accent: Accent;
  monogram: string; // 1–3 characters drawn on the device mockup when there are no screenshots
  icon?: string; // store icon under public/
  screenshots?: Screenshot[];
  availability?: string; // shown when the app has no public store listing
  featured: boolean;
  review?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: "Tamas Szelezsan",
  firstName: "Tamas",
  title: "Senior Android / Mobile Engineer",
  rotatingRoles: [
    "Android engineer",
    "Jetpack Compose nerd",
    "Kotlin Multiplatform builder",
    "media & video tinkerer",
    "agentic-workflow tamer",
  ],
  intro:
    "I build consumer mobile apps that millions of people use, most recently at Automattic on Pocket Casts and Tumblr. Kotlin and Jetpack Compose by heart, comfortable everywhere from Wear OS to Android TV, and fluent in KMP, Flutter and React Native.",
  location: "Hungary (CET)",
  availability: "Open to remote work",
  email: "tpszelezsan@gmail.com",
  links: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/tamas-szelezsan-512610122",
    },
    { label: "GitHub", url: "https://github.com/sztomek" },
    { label: "Email", url: "mailto:tpszelezsan@gmail.com" },
  ] satisfies Link[],
  stats: [
    { value: "14+", label: "years shipping mobile apps" },
    { value: "1M+", label: "active users on Pocket Casts" },
    {
      value: "6",
      label: "form factors: phone, tablet, Wear OS, Auto, TV, kiosk",
    },
    { value: "~50%", label: "of Pocket Casts screens moved to Compose by me" },
  ] satisfies Stat[],
  languages: ["English (professional)", "Hungarian (native)"],
  education: {
    degree: "BSc Computer Engineering",
    school: "University of Szeged, Hungary",
    year: "2013",
  },
};

export const experiences: Experience[] = [
  {
    id: "automattic",
    company: "Automattic",
    companyNote: "Pocket Casts & Tumblr",
    location: "Remote",
    kind: "full-time",
    start: "2022-06",
    end: "2026-11",
    summary:
      "Four and a half years as a Mobile Wrangler on two of Automattic’s biggest consumer apps, owning features from design to Google Play release.",
    roles: [
      {
        title: "Senior Android Engineer (Mobile Wrangler)",
        team: "Pocket Casts",
        start: "2025-04",
        end: "2026-11",
        highlights: [
          "Owned features end to end, from design to release, in a podcast app with 1M+ active users across phone, Wear OS, Android Auto / Automotive OS and Android TV. Shipped work was regularly featured on Google Play.",
          "Personally migrated about 50% of the app’s legacy XML screens to Jetpack Compose without disrupting releases.",
          "Built HLS video podcast playback on ExoPlayer / Media3, extending an audio-only player to support video.",
          "Led the migration from the legacy media compat library to Media3 sessions, keeping playback controllable from Android Auto, Wear OS (Horologist) and other media controllers.",
          "Shipped Smart Bookmarks, Playback 2025 (year-in-review) and a What’s New inbox in the open-source Pocket Casts Android codebase.",
          "Worked on Google Play Billing in-app purchases, and used Custom Tabs with injected session cookies to hand signed-in users over to web flows.",
          "Helped migrate the codebase from RxJava to Coroutines and Flow.",
          "Proposed and rolled out Claude skills and agentic workflows (Claude Code, OpenCode) that automate PR reviews and design-to-implementation checks.",
        ],
      },
      {
        title: "Senior Android Engineer (Mobile Wrangler)",
        team: "Tumblr",
        start: "2022-06",
        end: "2025-04",
        highlights: [
          "Built Tumblr TV, a performance-sensitive, vertically scrolling video and GIF feed that launched to all users in January 2025 as a default tab in the app.",
          "Delivered pixel-perfect screens and animations in Jetpack Compose and migrated legacy XML screens to Compose.",
          "Contributed to the Gradle modularisation of a large, multi-team Kotlin codebase (Coroutines/Flow, MVVM, Buildkite CI).",
          "Took part in a large-scale migration from RxJava to Coroutines and Flow, and worked on the in-app camera using the Camera2 APIs.",
          "Worked on Google Play Billing in-app purchases, localisation and Custom Tabs session handover.",
        ],
      },
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Coroutines & Flow",
      "Media3 / ExoPlayer",
      "Horologist",
      "Play Billing",
      "Camera2",
      "Gradle modularisation",
      "Buildkite",
      "Claude Code",
    ],
    apps: ["pocket-casts", "tumblr"],
    accent: "tomato",
  },
  {
    id: "elastic-wings",
    company: "Elastic Wings",
    location: "Remote",
    kind: "contract",
    start: "2025-01",
    end: "2025-06",
    summary:
      "Part-time contract: a Kotlin Multiplatform app for Android and iOS plus its React admin web app.",
    roles: [
      {
        title: "Senior Full-Stack Engineer (contract)",
        start: "2025-01",
        end: "2025-06",
        highlights: [
          "Built iScanIt, a Kotlin Multiplatform + Compose Multiplatform app for Android and iOS, for Masterprint's production tracking and operational workflows.",
          "Designed the shared KMP business layer: Ktor REST client, Koin dependency injection and MVVM presentation logic.",
          "Built the companion React / TypeScript admin web app (Vite, TanStack Query, Axios) against the same backend.",
        ],
      },
    ],
    tech: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Ktor",
      "Koin",
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
    ],
    apps: ["iscanit"],
    accent: "lime",
  },
  {
    id: "cybersolutions",
    company: "CyberSolutions",
    location: "Remote",
    kind: "contract",
    start: "2024-07",
    end: "2024-12",
    summary:
      "Part-time contract: real-time calling for a secure government voice and text client.",
    roles: [
      {
        title: "Senior Android Engineer (contract)",
        start: "2024-07",
        end: "2024-12",
        highlights: [
          "Integrated the LiveKit (WebRTC) SDK into Rubin and built the call screen, owning the real-time calling experience end to end.",
          "Built call and message notifications, and contributed to the app’s other screens.",
          "Applied encryption and secure storage patterns (Android Keystore) throughout the client.",
        ],
      },
    ],
    tech: ["Kotlin", "LiveKit", "WebRTC", "Android Keystore", "Notifications"],
    apps: ["rubin"],
    accent: "violet",
  },
  {
    id: "finshape",
    company: "Finshape",
    location: "Remote",
    kind: "contract",
    start: "2023-01",
    end: "2023-08",
    summary: "Part-time contract: features for a secure digital banking app.",
    roles: [
      {
        title: "Senior Android Engineer (contract)",
        start: "2023-01",
        end: "2023-08",
        highlights: [
          "Built features for Ipoteka Mobile, the digital banking app of Uzbekistan's Ipoteka Bank (Kotlin Multiplatform, Android), in a distributed team, including onboarding, KYC verification and transaction certification.",
          "Applied encryption and secure storage patterns (Android Keystore) to protect banking data.",
          "Built complex Jetpack Compose UIs with Coroutines and Flow, and contributed to CircleCI pipelines and automated testing.",
        ],
      },
    ],
    tech: [
      "Kotlin Multiplatform",
      "Jetpack Compose",
      "Coroutines & Flow",
      "Android Keystore",
      "CircleCI",
    ],
    apps: ["ipoteka"],
    accent: "sky",
  },
  {
    id: "screamingbox",
    company: "ScreamingBox",
    location: "Remote",
    kind: "contract",
    start: "2021-03",
    end: "2022-12",
    summary:
      "Part-time contract: led a Flutter healthcare app talking to medical IoT devices over BLE.",
    roles: [
      {
        title: "Senior Flutter Engineer (contract)",
        start: "2021-03",
        end: "2022-12",
        highlights: [
          "Led development of PKU Lab, Aptatek's Flutter healthcare app handling sensitive patient data and connecting to medical IoT devices over Bluetooth Low Energy.",
          "Designed the app architecture with Riverpod and built the CI/CD pipelines.",
          "Worked with product stakeholders to turn health-data workflows into clear, patient-facing UX.",
        ],
      },
    ],
    tech: ["Flutter", "Dart", "Riverpod", "Bluetooth Low Energy", "CI/CD"],
    apps: ["pku-lab"],
    accent: "mint",
  },
  {
    id: "uic-digital",
    company: "UIC Digital",
    location: "Remote",
    kind: "full-time",
    start: "2019-02",
    end: "2022-03",
    summary:
      "Three years of agency work: React Native, React and native Android for consumer and enterprise clients, including NBC.",
    roles: [
      {
        title: "Senior Mobile Engineer",
        start: "2019-02",
        end: "2022-03",
        highlights: [
          "Built React Native apps for consumer and enterprise clients, including the NBC News app.",
          "Built a React / React Native guest app and back-office platform for Wilderness Reserve, a UK luxury estate.",
          "Integrated native SDKs through custom React Native bridges and wrappers.",
          "Delivered Android apps for phone, tablet and Android TV in the OTT video-streaming space, including UEFA.tv and Channel 5's My5.",
        ],
      },
    ],
    tech: [
      "React Native",
      "React",
      "TypeScript",
      "Kotlin",
      "Android TV",
      "Native bridges",
    ],
    apps: ["uefa-tv", "my5", "nbc-news", "wilderness"],
    accent: "pink",
  },
  {
    id: "supercharge",
    company: "Supercharge",
    location: "Budapest, Hungary",
    kind: "earlier",
    start: "2018-01",
    end: "2019-02",
    summary: "Agency contract delivering Kodak Moments and its SDK.",
    roles: [
      {
        title: "Senior Android Engineer (contract)",
        start: "2018-01",
        end: "2019-02",
        highlights: [
          "Contributed to Kodak Moments, the photo-printing app, and the SDK behind it.",
          "Architected and implemented key app features, including the image-based product editor.",
        ],
      },
    ],
    tech: ["Kotlin", "Android SDK", "Image editing"],
    apps: ["kodak-moments"],
    accent: "sun",
  },
  {
    id: "infi",
    company: "INFI",
    location: "Remote",
    kind: "earlier",
    start: "2018-02",
    end: "2019-02",
    summary:
      "Contract: a white-label Flutter food-ordering app and an Android kiosk.",
    roles: [
      {
        title: "Senior Mobile Engineer (contract)",
        start: "2018-02",
        end: "2019-02",
        highlights: [
          "Built a white-label Flutter food-ordering app for restaurants (variants included SeoulTaco) and managed its Google Play and App Store releases.",
          "Maintained an Android self-service kiosk app.",
        ],
      },
    ],
    tech: ["Flutter", "Dart", "Android", "App Store", "Google Play"],
    apps: ["food-ordering"],
    accent: "orange",
  },
  {
    id: "red-steed",
    company: "Red Steed Studios",
    location: "Szeged, Hungary",
    kind: "earlier",
    start: "2016-09",
    end: "2017-12",
    summary: "First lead role: a team of four Android developers.",
    roles: [
      {
        title: "Android Team Lead",
        start: "2016-09",
        end: "2017-12",
        highlights: [
          "Led and mentored a team of 4 Android developers.",
          "Introduced MVVM to a monolithic codebase, improving code quality and maintainability.",
        ],
      },
    ],
    tech: ["Java", "Kotlin", "MVVM", "Mentoring"],
    apps: [],
    accent: "violet",
  },
  {
    id: "logmein",
    company: "LogMeIn",
    companyNote: "now GoTo",
    location: "Szeged, Hungary",
    kind: "earlier",
    start: "2014-03",
    end: "2016-09",
    summary: "Security and real-time video at a global SaaS company.",
    roles: [
      {
        title: "Android Engineer",
        start: "2014-03",
        end: "2016-09",
        highlights: [
          "Built an internal C++ / JNI SDK for WebRTC video calls.",
          "Contributed to the Android apps for LastPass (password manager), Rescue and Cubby, in Java.",
        ],
      },
    ],
    tech: ["Java", "C++", "JNI", "WebRTC"],
    apps: ["webrtc-sdk"],
    accent: "sky",
  },
  {
    id: "university-of-szeged",
    company: "University of Szeged",
    companyNote: "Software Engineering R&D",
    location: "Szeged, Hungary",
    kind: "earlier",
    start: "2012-03",
    end: "2014-03",
    summary: "Where it started: computer vision on Android, while studying.",
    roles: [
      {
        title: "Android Engineer (while studying)",
        start: "2012-03",
        end: "2014-03",
        highlights: [
          "Built Android R&D prototypes that ran OpenCV for object recognition and tracking on camera video.",
        ],
      },
    ],
    tech: ["Java", "OpenCV", "Android"],
    apps: [],
    accent: "lime",
  },
];

export const apps: App[] = [
  {
    slug: "cases",
    name: "CASES",
    tagline: "Every case has a story.",
    experienceId: null,
    period: "2026 – now",
    platforms: ["iOS", "Android", "Web"],
    role: "Frontend architect & lead engineer",
    status: "In development",
    summary:
      "A platform where dental professionals turn clinical photos into presentable cases, build a portfolio, learn from each other and connect with brands.",
    context:
      "CASES started as a prototype and is being rebuilt clean-sheet: one Expo Router app serving iOS, Android and web, consuming a Spring Boot backend through an OpenAPI contract. I wrote the architecture blueprint and drive delivery with a fleet of AI coding agents that I orchestrate and review.",
    built: [
      "Wrote the frontend architecture blueprint and ADRs: mobile first, contract first, enforced package boundaries.",
      "Studio: a photo-case editor with layouts, canvas styles, branding and JPEG export, drawn by one Skia painter for preview and export.",
      "Align: manual and automatic photo alignment backed by a native OpenCV C++ module for iOS and Android.",
      "A golden-image parity suite that checks the native painters against a TypeScript reference painter.",
      "Library: server-side search, creator profiles and published cases, plus OIDC + PKCE sign-in.",
      "Conductor: my own control plane that delegates scoped tasks to AI coding workers in isolated git worktrees and gates them on checks.",
    ],
    features: [
      {
        title: "Studio",
        body: "Turn a set of clinical photos into a polished, branded case story with layouts, alignment and export.",
      },
      {
        title: "Library",
        body: "Search published cases by problem, material or manufacturer, and follow creators.",
      },
      {
        title: "Brands",
        body: "Manufacturer pages connect products to the real cases that use them.",
      },
    ],
    stats: [
      { value: "1,000+", label: "commits in the frontend rebuild" },
      { value: "3", label: "platforms from one codebase" },
      { value: "C++", label: "native OpenCV alignment module" },
    ],
    tech: [
      "Expo Router",
      "React Native",
      "TypeScript",
      "React Native Skia",
      "OpenCV (C++)",
      "OpenAPI / orval",
      "Spring Boot",
      "Claude Code",
      "OpenCode",
    ],
    links: [{ label: "casesdental.com", url: "https://casesdental.com" }],
    accent: "mint",
    monogram: "c.",
    icon: "/apps/cases/icon.webp",
    screenshots: [
      { src: "/apps/cases/phone-1.webp", alt: "CASES home", device: "phone" },
      {
        src: "/apps/cases/phone-2.webp",
        alt: "CASES Library search",
        device: "phone",
      },
      {
        src: "/apps/cases/phone-3.webp",
        alt: "A published case",
        device: "phone",
      },
      {
        src: "/apps/cases/phone-4.webp",
        alt: "A creator profile",
        device: "phone",
      },
    ],
    featured: true,
  },
  {
    slug: "pocket-casts",
    name: "Pocket Casts",
    tagline: "The podcast app, now with video.",
    experienceId: "automattic",
    client: "Automattic",
    period: "2025 – 2026",
    platforms: ["Android", "Wear OS", "Android Auto", "Android TV", "Tablet"],
    role: "Senior Android Engineer",
    summary:
      "A podcast player with 1M+ active users across phone, watch, car and TV. Open source.",
    context:
      "Pocket Casts is a long-lived, open-source Kotlin codebase shipping to every Android form factor. My work balanced modernisation (Compose, Media3, Coroutines) with shipping visible features users loved.",
    built: [
      "HLS video podcast playback on ExoPlayer / Media3, turning an audio-only player into a video player.",
      "The migration from media compat to Media3 sessions, keeping Android Auto, Wear OS and other controllers working.",
      "About half of the app’s legacy XML screens migrated to Jetpack Compose without disrupting releases.",
      "Smart Bookmarks, Playback 2025 (year-in-review) and a What’s New inbox, end to end.",
      "Claude skills and agentic workflows for PR reviews and design-to-implementation checks.",
    ],
    features: [
      {
        title: "Video podcasts",
        body: "HLS video playback on Media3 inside an audio-first player.",
      },
      {
        title: "Playback 2025",
        body: "A story-style year-in-review built in Compose.",
      },
      {
        title: "Smart Bookmarks",
        body: "Save and revisit moments inside episodes.",
      },
    ],
    stats: [
      { value: "1M+", label: "active users" },
      { value: "~50%", label: "of screens migrated to Compose" },
      { value: "5", label: "form factors" },
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Media3 / ExoPlayer",
      "Coroutines & Flow",
      "Horologist",
      "Play Billing",
      "Buildkite",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=au.com.shiftyjelly.pocketcasts",
      },
      {
        label: "Source on GitHub",
        url: "https://github.com/Automattic/pocket-casts-android",
      },
    ],
    accent: "tomato",
    monogram: "PC",
    icon: "/apps/pocket-casts/icon.webp",
    screenshots: [
      {
        src: "/apps/pocket-casts/phone-1.webp",
        alt: "Pocket Casts player",
        device: "phone",
      },
      {
        src: "/apps/pocket-casts/phone-2.webp",
        alt: "Podcast folders",
        device: "phone",
      },
      {
        src: "/apps/pocket-casts/phone-3.webp",
        alt: "Playlists",
        device: "phone",
      },
      {
        src: "/apps/pocket-casts/phone-4.webp",
        alt: "Up Next queue",
        device: "phone",
      },
      {
        src: "/apps/pocket-casts/phone-5.webp",
        alt: "Episode details",
        device: "phone",
      },
      {
        src: "/apps/pocket-casts/tv-1.webp",
        alt: "Pocket Casts on Android TV, screen 1",
        device: "tv",
      },
    ],
    featured: true,
  },
  {
    slug: "tumblr",
    name: "Tumblr",
    tagline: "Where Tumblr TV, its vertical video & GIF feed, was born.",
    experienceId: "automattic",
    client: "Automattic",
    period: "2022 – 2025",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "The Tumblr Android app, serving millions of users. My headline project was Tumblr TV, a performance-sensitive, vertically scrolling video and GIF feed that launched to all users in January 2025 as a default tab.",
    context:
      "Tumblr is a large, long-lived, multi-team Kotlin codebase. Alongside feature work I helped modernise it: Compose, Coroutines and Gradle modularisation.",
    built: [
      "Tumblr TV: a performance-sensitive, full-screen vertical feed of video and GIFs, shipped as a default tab.",
      "Pixel-perfect Compose screens and animations, and XML-to-Compose migrations.",
      "Google Play Billing in-app purchases, localisation, and Custom Tabs session handover to web flows.",
      "Contributions to Gradle modularisation and the RxJava → Coroutines migration.",
      "In-app camera work on the Camera2 APIs.",
    ],
    features: [
      {
        title: "Tumblr TV",
        body: "Swipe through video and GIFs in a full-screen vertical feed.",
      },
      {
        title: "Default tab",
        body: "Shipped to everyone as a first-class tab in January 2025.",
      },
      {
        title: "Compose everywhere",
        body: "New screens and animations built in Jetpack Compose.",
      },
    ],
    stats: [
      { value: "Jan 2025", label: "Tumblr TV launched to all users" },
      { value: "Millions", label: "of Tumblr users" },
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "ExoPlayer",
      "Coroutines & Flow",
      "Camera2",
      "Play Billing",
      "Gradle modules",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.tumblr",
      },
    ],
    accent: "sky",
    monogram: "t",
    icon: "/apps/tumblr/icon.webp",
    screenshots: [
      {
        src: "/apps/tumblr/phone-1.webp",
        alt: "Tumblr dashboard",
        device: "phone",
      },
      {
        src: "/apps/tumblr/phone-2.webp",
        alt: "Create, reblog, connect",
        device: "phone",
      },
      {
        src: "/apps/tumblr/phone-3.webp",
        alt: "Express yourself",
        device: "phone",
      },
      {
        src: "/apps/tumblr/phone-4.webp",
        alt: "Feed your inspiration",
        device: "phone",
      },
      {
        src: "/apps/tumblr/phone-5.webp",
        alt: "The internet begins here",
        device: "phone",
      },
      {
        src: "/apps/tumblr/phone-6.webp",
        alt: "Join the community",
        device: "phone",
      },
    ],
    featured: true,
  },
  {
    slug: "uefa-tv",
    name: "UEFA.tv",
    tagline: "Always football, always on: phone, tablet and the big screen.",
    experienceId: "uic-digital",
    client: "UEFA (via UIC Digital)",
    period: "2019 – 2022",
    platforms: ["Android", "Tablet", "Android TV"],
    role: "Senior Mobile Engineer",
    summary:
      "UEFA's free streaming service for highlights, archive matches, documentaries and live games, on Android phones, tablets and Android TV.",
    context:
      "An OTT video app shipping to three Android form factors, each with its own navigation model, from touch to the D-pad.",
    built: [
      "Android phone, tablet and Android TV experiences for the OTT video-streaming service.",
      "Video playback and lean-back TV navigation.",
    ],
    features: [
      {
        title: "Big screen",
        body: "A lean-back Android TV app driven by the remote.",
      },
      {
        title: "On the go",
        body: "Phone and tablet apps for highlights and classic matches.",
      },
    ],
    stats: [{ value: "3", label: "Android form factors" }],
    tech: ["Kotlin", "ExoPlayer", "Android TV / Leanback"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.uefa.uefatv",
      },
    ],
    accent: "violet",
    monogram: "U",
    icon: "/apps/uefa-tv/icon.webp",
    screenshots: [
      {
        src: "/apps/uefa-tv/phone-1.webp",
        alt: "UEFA.tv home",
        device: "phone",
      },
      {
        src: "/apps/uefa-tv/phone-2.webp",
        alt: "Competition highlights",
        device: "phone",
      },
      {
        src: "/apps/uefa-tv/phone-3.webp",
        alt: "Match of the week",
        device: "phone",
      },
      {
        src: "/apps/uefa-tv/phone-4.webp",
        alt: "Classic archive footage",
        device: "phone",
      },
      {
        src: "/apps/uefa-tv/tv-1.webp",
        alt: "UEFA.tv on Android TV, screen 1",
        device: "tv",
      },
      {
        src: "/apps/uefa-tv/tv-2.webp",
        alt: "UEFA.tv on Android TV, screen 2",
        device: "tv",
      },
      {
        src: "/apps/uefa-tv/tv-3.webp",
        alt: "UEFA.tv on Android TV, screen 3",
        device: "tv",
      },
    ],
    featured: true,
  },
  {
    slug: "my5",
    name: "My5",
    tagline: "Channel 5's streaming app, live and on demand.",
    experienceId: "uic-digital",
    client: "Channel 5 (via UIC Digital)",
    period: "2019 – 2022",
    platforms: ["Android", "Tablet", "Android TV"],
    role: "Senior Mobile Engineer",
    summary:
      "The UK broadcaster Channel 5's streaming app: live TV and thousands of shows on demand, on Android phones, tablets and Android TV.",
    context:
      "A UK-only OTT service that has to feel at home on a phone in your hand and on the TV across the room.",
    built: [
      "Android phone, tablet and Android TV experiences for the OTT video-streaming service.",
      "Video playback and lean-back TV navigation.",
    ],
    features: [
      {
        title: "Live & on demand",
        body: "Live channels next to a deep catalogue of box sets.",
      },
      {
        title: "Every screen",
        body: "Phone, tablet and Android TV from one product.",
      },
    ],
    stats: [],
    tech: ["Kotlin", "ExoPlayer", "Android TV / Leanback"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.channel5.my5",
      },
    ],
    accent: "sun",
    monogram: "5",
    icon: "/apps/my5/icon.webp",
    screenshots: [
      { src: "/apps/my5/phone-1.webp", alt: "It's all on 5", device: "phone" },
      {
        src: "/apps/my5/phone-2.webp",
        alt: "Personalised home",
        device: "phone",
      },
      {
        src: "/apps/my5/phone-3.webp",
        alt: "Live TV and extra channels",
        device: "phone",
      },
      { src: "/apps/my5/phone-4.webp", alt: "Kids shows", device: "phone" },
      {
        src: "/apps/my5/phone-5.webp",
        alt: "Shows and movies",
        device: "phone",
      },
      {
        src: "/apps/my5/phone-6.webp",
        alt: "Drama and true crime",
        device: "phone",
      },
    ],
    featured: true,
  },
  {
    slug: "ipoteka",
    name: "Ipoteka Mobile",
    tagline: "Digital banking for Ipoteka Bank, Uzbekistan.",
    experienceId: "finshape",
    client: "Ipoteka Bank (via Finshape)",
    period: "2023",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "The mobile banking app of Ipoteka Bank in Uzbekistan, built by Finshape with Kotlin Multiplatform: cards, transfers, payments, deposits and loans.",
    context:
      "A distributed team building a secure banking client where security reviews gate every release.",
    built: [
      "Onboarding, KYC verification and transaction certification flows.",
      "Keystore-backed encryption and secure storage for banking data.",
      "Complex Compose UIs, CircleCI pipelines and automated tests.",
    ],
    features: [
      { title: "KYC", body: "Identity verification built into onboarding." },
      {
        title: "Certification",
        body: "Strong confirmation for sensitive transactions.",
      },
    ],
    stats: [],
    tech: [
      "Kotlin Multiplatform",
      "Jetpack Compose",
      "Coroutines & Flow",
      "Android Keystore",
      "CircleCI",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.IpotekaMobile.v2",
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/app/id6502378970",
      },
    ],
    accent: "lime",
    monogram: "IB",
    icon: "/apps/ipoteka/icon.webp",
    screenshots: [
      {
        src: "/apps/ipoteka/phone-1.webp",
        alt: "Quick microloans",
        device: "phone",
      },
      {
        src: "/apps/ipoteka/phone-2.webp",
        alt: "Free transfers",
        device: "phone",
      },
      {
        src: "/apps/ipoteka/phone-3.webp",
        alt: "Payment services",
        device: "phone",
      },
      {
        src: "/apps/ipoteka/phone-4.webp",
        alt: "Transfers to relatives",
        device: "phone",
      },
      { src: "/apps/ipoteka/phone-5.webp", alt: "Deposits", device: "phone" },
    ],
    featured: true,
  },
  {
    slug: "iscanit",
    name: "iScanIt",
    tagline: "Production tracking for Masterprint, one Kotlin codebase.",
    experienceId: "elastic-wings",
    client: "Masterprint (via Elastic Wings)",
    period: "2025",
    platforms: ["Android", "iOS", "Web"],
    role: "Senior Full-Stack Engineer",
    summary:
      "iScanIt is a Kotlin Multiplatform app for Masterprint's production tracking and operational workflows, with a companion React admin web app.",
    context:
      "The client needed the same workflows on Android and iOS without two codebases, and an admin console for the office.",
    built: [
      "A Compose Multiplatform UI on a shared KMP business layer.",
      "Ktor REST client, Koin DI and MVVM presentation logic shared across platforms.",
      "A React / TypeScript admin web app (Vite, TanStack Query) against the same backend.",
    ],
    features: [
      {
        title: "Shared core",
        body: "Business logic written once in Kotlin, running on Android and iOS.",
      },
      {
        title: "Admin console",
        body: "A React web app for managing the same data from the desk.",
      },
    ],
    stats: [
      { value: "2 + 1", label: "mobile platforms + web" },
      { value: "1", label: "shared Kotlin business layer" },
    ],
    tech: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Ktor",
      "Koin",
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
    ],
    links: [],
    accent: "lime",
    monogram: "iS",
    availability: "Built for Masterprint; not publicly listed",
    featured: false,
  },
  {
    slug: "rubin",
    name: "Rubin",
    tagline: "Encrypted voice & text for a government body.",
    experienceId: "cybersolutions",
    client: "CyberSolutions",
    period: "2024",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "Rubin is a secure voice and text chat client used by a Hungarian government body, with real-time calls on LiveKit.",
    context:
      "Security came first: every screen had to respect strict data-protection rules.",
    built: [
      "LiveKit (WebRTC) integration and the call screen, owning real-time calling end to end.",
      "Call and message notifications.",
      "Android Keystore-backed encryption and secure storage throughout the client.",
    ],
    features: [
      {
        title: "Real-time calls",
        body: "WebRTC calls on LiveKit with a native call screen.",
      },
      {
        title: "Secure by default",
        body: "Keystore-backed encryption for everything stored on device.",
      },
    ],
    stats: [{ value: "WebRTC", label: "real-time voice" }],
    tech: ["Kotlin", "LiveKit", "WebRTC", "Android Keystore"],
    links: [],
    accent: "violet",
    monogram: "R",
    availability: "Government contract under NDA; not publicly distributed",
    featured: false,
  },
  {
    slug: "pku-lab",
    name: "PKU Lab",
    tagline: "Home phenylalanine testing for people with PKU, by Aptatek.",
    experienceId: "screamingbox",
    client: "Aptatek (via ScreamingBox)",
    period: "2021 – 2022",
    platforms: ["Android", "iOS"],
    role: "Lead Flutter Engineer",
    summary:
      "PKU Lab is Aptatek's Flutter app for people with phenylketonuria (PKU), collecting results from a medical IoT test device over Bluetooth Low Energy.",
    context:
      "Patients needed a calm, simple app; the devices needed reliable BLE connections and careful data handling.",
    built: [
      "The app architecture on Riverpod, and the CI/CD pipelines.",
      "Connectivity to medical IoT devices over Bluetooth Low Energy.",
      "Patient-facing UX for health-data workflows, worked out with product stakeholders.",
    ],
    features: [
      {
        title: "BLE devices",
        body: "Pair and sync medical devices over Bluetooth Low Energy.",
      },
      { title: "Patient UX", body: "Clear flows for sensitive health data." },
    ],
    stats: [],
    tech: ["Flutter", "Dart", "Riverpod", "Bluetooth Low Energy", "CI/CD"],
    links: [],
    accent: "mint",
    monogram: "PKU",
    availability: "Investigational medical device; not publicly listed",
    featured: false,
  },
  {
    slug: "nbc-news",
    name: "NBC News",
    tagline: "Breaking news, live video and podcasts from NBC News.",
    experienceId: "uic-digital",
    client: "NBC News (via UIC Digital)",
    period: "2019 – 2022",
    platforms: ["Android", "iOS"],
    role: "Senior Mobile Engineer",
    summary:
      "The NBC News app, built in React Native, with the client's native SDKs integrated through custom bridges.",
    context:
      "Built inside a US client team, integrating the client’s existing platform and native SDKs.",
    built: [
      "React Native screens and navigation.",
      "Custom native bridges and wrappers for third-party SDKs.",
    ],
    features: [
      {
        title: "Native bridges",
        body: "Third-party native SDKs exposed cleanly to React Native.",
      },
    ],
    stats: [],
    tech: ["React Native", "TypeScript", "Native SDK bridges"],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.zumobi.msnbc",
      },
      { label: "App Store", url: "https://apps.apple.com/app/id319740707" },
    ],
    accent: "pink",
    monogram: "N",
    icon: "/apps/nbc-news/icon.webp",
    screenshots: [
      {
        src: "/apps/nbc-news/phone-1.webp",
        alt: "Top stories and breaking news",
        device: "phone",
      },
      {
        src: "/apps/nbc-news/phone-2.webp",
        alt: "Watch live and on demand",
        device: "phone",
      },
      {
        src: "/apps/nbc-news/phone-3.webp",
        alt: "Subscriber briefings",
        device: "phone",
      },
      {
        src: "/apps/nbc-news/phone-4.webp",
        alt: "Live audio and podcasts",
        device: "phone",
      },
      { src: "/apps/nbc-news/phone-5.webp", alt: "Discover", device: "phone" },
    ],
    featured: false,
  },
  {
    slug: "wilderness",
    name: "Wilderness Reserve",
    tagline: "Guest app & back office for a 5,000-acre Suffolk estate.",
    experienceId: "uic-digital",
    client: "Wilderness Reserve (via UIC Digital)",
    period: "2019 – 2022",
    platforms: ["Android", "iOS", "Web"],
    role: "Senior Mobile Engineer",
    summary:
      "Wilderness Reserve is a collection of exclusive-use country houses and luxury cottages on a Suffolk estate. I built its React Native guest app plus a React back-office platform, within the client’s existing systems.",
    context:
      "Guests use the app during their stay; staff manage content and requests in the back office.",
    built: ["The React Native guest app.", "The React back-office platform."],
    features: [],
    stats: [],
    tech: ["React Native", "React", "TypeScript"],
    links: [
      {
        label: "wildernessreserve.com",
        url: "https://www.wildernessreserve.com",
      },
    ],
    accent: "sun",
    monogram: "W",
    availability: "Private guest app; not publicly listed",
    featured: false,
  },
  {
    slug: "kodak-moments",
    name: "Kodak Moments",
    tagline: "Turn photos into prints, books and gifts.",
    experienceId: "supercharge",
    client: "Kodak (via Supercharge)",
    period: "2018 – 2019",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "Kodak Moments, the photo-printing app, and the SDK behind it, including the image-based product editor.",
    context:
      "Delivered in an agency team for Kodak. The app was discontinued in 2024; ordering continues on the web.",
    built: [
      "Contributions to the SDK and the companion app.",
      "Architecture and implementation of the product editor.",
    ],
    features: [
      {
        title: "Product editor",
        body: "Arrange and edit photos for printed products.",
      },
    ],
    stats: [],
    tech: ["Kotlin", "Android SDK", "Image processing"],
    links: [{ label: "kodakmoments.com", url: "https://www.kodakmoments.com" }],
    accent: "sun",
    monogram: "K",
    availability: "App discontinued in 2024",
    featured: false,
  },
  {
    slug: "food-ordering",
    name: "White-label Food Ordering",
    tagline: "One app, many restaurants, SeoulTaco among them.",
    experienceId: "infi",
    client: "INFI",
    period: "2018 – 2019",
    platforms: ["Android", "iOS", "Kiosk"],
    role: "Senior Mobile Engineer",
    summary:
      "A white-label Flutter food-ordering app for restaurants, plus an Android self-service kiosk. One of its branded variants was SeoulTaco.",
    context: "Each restaurant got its own branded app from the same codebase.",
    built: [
      "The Flutter app and its white-label theming.",
      "Google Play and App Store releases.",
      "Maintenance of the Android kiosk app.",
    ],
    features: [
      {
        title: "White-label",
        body: "One Flutter codebase, re-skinned per restaurant brand.",
      },
      {
        title: "SeoulTaco",
        body: "One of the branded variants shipped to the stores.",
      },
    ],
    stats: [],
    tech: ["Flutter", "Dart", "Android"],
    links: [],
    accent: "orange",
    monogram: "🍔",
    availability: "Variants no longer listed",
    featured: false,
  },
  {
    slug: "webrtc-sdk",
    name: "WebRTC Video SDK",
    tagline: "Native video calls under the hood.",
    experienceId: "logmein",
    client: "LogMeIn",
    period: "2014 – 2016",
    platforms: ["Android"],
    role: "Android Engineer",
    summary:
      "An internal C++ / JNI SDK for WebRTC video calls, alongside work on LastPass, Rescue and Cubby.",
    context: "Bridging native C++ WebRTC into Android apps through JNI.",
    built: [
      "The C++ / JNI WebRTC SDK.",
      "Contributions to the LastPass, Rescue and Cubby Android apps.",
    ],
    features: [],
    stats: [],
    tech: ["C++", "JNI", "WebRTC", "Java"],
    links: [],
    accent: "sky",
    monogram: "RTC",
    availability: "Internal SDK",
    featured: false,
  },
];

export const skills: SkillGroup[] = [
  {
    name: "Android",
    items: [
      "Kotlin",
      "Java",
      "Jetpack Compose",
      "Coroutines & Flow",
      "Media3 / ExoPlayer",
      "Room",
      "Hilt / Dagger",
      "Koin",
      "Camera2",
    ],
  },
  {
    name: "Cross-platform",
    items: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Flutter",
      "React Native",
      "React",
      "TypeScript",
    ],
  },
  {
    name: "Architecture",
    items: ["MVVM", "MVI", "Clean Architecture", "Gradle modularisation"],
  },
  {
    name: "Platforms",
    items: [
      "Phone & tablet",
      "Wear OS",
      "Android Auto / Automotive",
      "Android TV",
      "iOS (KMP, Flutter, RN)",
      "Web",
    ],
  },
  {
    name: "Real-time & media",
    items: [
      "WebRTC",
      "LiveKit",
      "HLS",
      "Bluetooth Low Energy",
      "OpenCV",
      "C++ / JNI",
    ],
  },
  {
    name: "Quality & delivery",
    items: [
      "JUnit",
      "Espresso",
      "Robolectric",
      "Turbine",
      "Compose UI tests",
      "Buildkite",
      "CircleCI",
      "Play Console",
    ],
  },
  {
    name: "AI-assisted development",
    items: [
      "Claude Code",
      "OpenCode",
      "Custom Claude skills",
      "Agentic PR review",
      "Design-to-implementation checks",
    ],
  },
];
