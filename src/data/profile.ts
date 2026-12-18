// Single source of truth for the site's content, merged from Tamas's CVs (Nov–Dec 2026).
// Fields named `review` mark facts the CVs disagree on; Tamas resolves them, the UI never renders them.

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
  monogram: string; // 1–2 characters drawn on the device mockup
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
  review:
    "CV links github.com/sztomek, but the site repo lives on github.com/tpszelezsan. Pick which GitHub to show.",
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
    apps: ["pocket-casts", "tumblr-tv"],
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
          "Built a Kotlin Multiplatform + Compose Multiplatform app for Android and iOS for production tracking and operational workflows.",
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
    apps: ["elastic-wings-tracker"],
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
          "Integrated the LiveKit (WebRTC) SDK and built the call screen, owning the real-time calling experience end to end.",
          "Built call and message notifications, and contributed to the app’s other screens.",
          "Applied encryption and secure storage patterns (Android Keystore) throughout the client.",
        ],
      },
    ],
    tech: ["Kotlin", "LiveKit", "WebRTC", "Android Keystore", "Notifications"],
    apps: ["secure-comms"],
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
          "Built features for a secure digital banking app (Kotlin Multiplatform, Android) in a distributed team, including onboarding, KYC verification and transaction certification.",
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
    apps: ["banking-app"],
    accent: "sky",
    review: "Finshape appears only in the TensorPass CV. Keep it?",
  },
  {
    id: "screamingbox",
    company: "ScreamingBox",
    location: "Remote",
    kind: "contract",
    start: "2022-03",
    end: "2023-12",
    summary:
      "Part-time contract: led a Flutter healthcare app talking to medical IoT devices over BLE.",
    roles: [
      {
        title: "Senior Flutter Engineer (contract)",
        start: "2022-03",
        end: "2023-12",
        highlights: [
          "Led development of a Flutter healthcare app handling sensitive patient data and connecting to medical IoT devices over Bluetooth Low Energy.",
          "Designed the app architecture with Riverpod and built the CI/CD pipelines.",
          "Worked with product stakeholders to turn health-data workflows into clear, patient-facing UX.",
        ],
      },
    ],
    tech: ["Flutter", "Dart", "Riverpod", "Bluetooth Low Energy", "CI/CD"],
    apps: ["health-ble"],
    accent: "mint",
    review:
      "Five CVs say Mar 2022 – Dec 2023; the TensorPass CV says Mar 2021 – Dec 2022. Using 2022–2023.",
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
          "Built React Native apps for consumer and enterprise clients, including a news reader app for NBC.",
          "Built a React / React Native guest app and back-office platform for a UK luxury resort group.",
          "Integrated native SDKs through custom React Native bridges and wrappers.",
          "Delivered Android apps for phone, tablet and Android TV in the OTT video-streaming space.",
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
    apps: ["nbc-news-reader", "resort-guest-app", "ott-streaming"],
    accent: "pink",
  },
  {
    id: "supercharge",
    company: "Supercharge",
    location: "Budapest, Hungary",
    kind: "earlier",
    start: "2018-01",
    end: "2019-02",
    summary: "Agency contract delivering an SDK and companion app for Kodak.",
    roles: [
      {
        title: "Senior Android Engineer (contract)",
        start: "2018-01",
        end: "2019-02",
        highlights: [
          "Contributed to an SDK and its companion Android app for Kodak.",
          "Architected and implemented key app features, including the image-based product editor.",
        ],
      },
    ],
    tech: ["Kotlin", "Android SDK", "Image editing"],
    apps: ["kodak-editor"],
    accent: "sun",
    review:
      "Supercharge (Jan 2018 – Feb 2019) overlaps INFI (Feb 2018 – Feb 2019) and is missing from the base CV. Confirm both.",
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
          "Built a white-label Flutter food-ordering app for restaurants and managed its Google Play and App Store releases.",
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
    featured: true,
    review:
      "Confirm your role title, what can be shown publicly, and whether to link casesdental.com.",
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
    featured: true,
  },
  {
    slug: "tumblr-tv",
    name: "Tumblr TV",
    tagline: "An endless, vertical video & GIF feed.",
    experienceId: "automattic",
    client: "Automattic",
    period: "2022 – 2025",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "A performance-sensitive, vertically scrolling video and GIF feed that launched to all Tumblr users in January 2025 as a default tab.",
    context:
      "Tumblr serves millions of users from a large, multi-team Kotlin codebase. Tumblr TV had to feel instant while mixing video and GIFs in one full-screen feed.",
    built: [
      "The Tumblr TV feed: a performance-sensitive, full-screen vertical feed of video and GIFs.",
      "Pixel-perfect Compose screens and animations, and XML-to-Compose migrations.",
      "Contributions to Gradle modularisation and the RxJava → Coroutines migration.",
      "In-app camera work on the Camera2 APIs.",
    ],
    features: [
      {
        title: "Vertical feed",
        body: "Swipe through video and GIFs in a full-screen pager.",
      },
      {
        title: "Default tab",
        body: "Shipped to everyone as a first-class tab in January 2025.",
      },
    ],
    stats: [
      { value: "Jan 2025", label: "launched to all users" },
      { value: "Millions", label: "of Tumblr users" },
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "ExoPlayer",
      "Coroutines & Flow",
      "MVVM",
      "Gradle modules",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.tumblr",
      },
    ],
    accent: "sky",
    monogram: "TV",
    featured: true,
  },
  {
    slug: "elastic-wings-tracker",
    name: "Production Tracker",
    tagline: "One Kotlin codebase for Android and iOS, plus a React admin.",
    experienceId: "elastic-wings",
    client: "Elastic Wings",
    period: "2025",
    platforms: ["Android", "iOS", "Web"],
    role: "Senior Full-Stack Engineer",
    summary:
      "A Kotlin Multiplatform app for production tracking and operational workflows, with a companion React admin web app.",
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
    monogram: "EW",
    featured: true,
  },
  {
    slug: "secure-comms",
    name: "Secure Comms",
    tagline: "Encrypted voice & text for a government body.",
    experienceId: "cybersolutions",
    client: "CyberSolutions",
    period: "2024",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "A secure voice and text chat client used by a Hungarian government body, with real-time calls on LiveKit.",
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
    monogram: "SC",
    featured: false,
  },
  {
    slug: "banking-app",
    name: "Digital Banking",
    tagline: "Onboarding, KYC and secure transactions.",
    experienceId: "finshape",
    client: "Finshape",
    period: "2023",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "Features for a secure digital banking app built with Kotlin Multiplatform.",
    context:
      "A distributed team building a white-label banking client where security reviews gate every release.",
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
    links: [],
    accent: "sky",
    monogram: "FS",
    featured: false,
  },
  {
    slug: "health-ble",
    name: "Connected Health",
    tagline: "Medical IoT devices, talking over Bluetooth.",
    experienceId: "screamingbox",
    client: "ScreamingBox",
    period: "2022 – 2023",
    platforms: ["Android", "iOS"],
    role: "Lead Flutter Engineer",
    summary:
      "A Flutter healthcare app collecting patient data from medical IoT devices over Bluetooth Low Energy.",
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
    monogram: "H+",
    featured: false,
  },
  {
    slug: "nbc-news-reader",
    name: "NBC News Reader",
    tagline: "News on the go for NBC.",
    experienceId: "uic-digital",
    client: "NBC (via UIC Digital)",
    period: "2019 – 2022",
    platforms: ["Android", "iOS"],
    role: "Senior Mobile Engineer",
    summary:
      "A React Native news reader app for NBC, with native SDKs integrated through custom bridges.",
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
    links: [],
    accent: "pink",
    monogram: "N",
    featured: false,
  },
  {
    slug: "resort-guest-app",
    name: "Luxury Resort Guest App",
    tagline: "Guest app & back office for a UK resort group.",
    experienceId: "uic-digital",
    client: "UK luxury resort group (via UIC Digital)",
    period: "2019 – 2022",
    platforms: ["Android", "iOS", "Web"],
    role: "Senior Mobile Engineer",
    summary:
      "A React Native guest app plus a React back-office platform, built within the client’s existing systems.",
    context:
      "Guests use the app during their stay; staff manage content and requests in the back office.",
    built: ["The React Native guest app.", "The React back-office platform."],
    features: [],
    stats: [],
    tech: ["React Native", "React", "TypeScript"],
    links: [],
    accent: "sun",
    monogram: "R",
    featured: false,
  },
  {
    slug: "ott-streaming",
    name: "OTT Streaming Apps",
    tagline: "Video streaming on phone, tablet and TV.",
    experienceId: "uic-digital",
    period: "2019 – 2022",
    platforms: ["Android", "Tablet", "Android TV"],
    role: "Senior Mobile Engineer",
    summary:
      "Android apps for phone, tablet and Android TV in the OTT video-streaming space.",
    context:
      "One product, three form factors, each with its own navigation model, from touch to D-pad.",
    built: [
      "Phone, tablet and Android TV experiences.",
      "Video playback and lean-back navigation.",
    ],
    features: [],
    stats: [],
    tech: ["Kotlin", "ExoPlayer", "Android TV / Leanback"],
    links: [],
    accent: "orange",
    monogram: "▶",
    featured: false,
  },
  {
    slug: "kodak-editor",
    name: "Kodak Product Editor",
    tagline: "Turn photos into printed products.",
    experienceId: "supercharge",
    client: "Kodak (via Supercharge)",
    period: "2018 – 2019",
    platforms: ["Android"],
    role: "Senior Android Engineer",
    summary:
      "An SDK and companion Android app for Kodak, including the image-based product editor.",
    context: "Delivered in an agency team for Kodak.",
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
    links: [],
    accent: "sun",
    monogram: "K",
    featured: false,
  },
  {
    slug: "food-ordering",
    name: "White-label Food Ordering",
    tagline: "One app, many restaurants.",
    experienceId: "infi",
    client: "INFI",
    period: "2018 – 2019",
    platforms: ["Android", "iOS", "Kiosk"],
    role: "Senior Mobile Engineer",
    summary:
      "A white-label Flutter food-ordering app for restaurants, plus an Android self-service kiosk.",
    context: "Each restaurant got its own branded app from the same codebase.",
    built: [
      "The Flutter app and its white-label theming.",
      "Google Play and App Store releases.",
      "Maintenance of the Android kiosk app.",
    ],
    features: [],
    stats: [],
    tech: ["Flutter", "Dart", "Android"],
    links: [],
    accent: "orange",
    monogram: "🍔",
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
