# Sota Hirose — Portfolio

A Japanese/English portfolio for Sota Hirose, a second-year undergraduate in Kobe University’s Faculty of System Informatics. Japanese is the default, with a manual English switch. Built as a static Astro site with Lucide icons.

## Run

Requires Node 22.12+ and npm 9.6+.

```sh
npm install
npm run dev
npm run build
npm run verify
```

`dist/` contains the deployable static site. No API keys, database, accounts, or backend are required.

`tsconfig.json` extends Astro's strict preset so editors can resolve Astro types and package imports correctly.

## Pages

- `/` (Japanese) and `/en/` (English): portfolio home
- `/projects/learning-deck/` and `/en/projects/learning-deck/`: Learning Deck case study
- `/projects/tsuzutore/` and `/en/projects/tsuzutore/`: つづトレ (Tsuzutore) Android app case study
- `/projects/discussion-ai/` and `/en/projects/discussion-ai/`: AI prototype case study
- `/projects/allergy-ux/` and `/en/projects/allergy-ux/`: UI/UX case study
- `/projects/portfolio/` and `/en/projects/portfolio/`: this portfolio’s design and implementation
- `/cv/` and `/en/cv/`: printable CV

The site opens in Japanese at `/`. The header displays 日本語 / English; visitors can select English to switch manually, then return with the same switch. It preserves the current page, and internal navigation stays in the selected language. Existing `/ja/` URLs continue to display Japanese, with canonical links pointing to the corresponding default routes.

The email opens the visitor’s email app; its copy button reports success or failure. Contact has outlined LinkedIn and GitHub buttons at every screen size; the CV is reached from the hero's document icon and the header's cv link instead. The buttons open the user-provided profiles, https://www.linkedin.com/in/sotahirose/ and https://github.com/genin753 (added 26 November 2026), in a new tab, with localized accessible labels and `noopener noreferrer`. The GitHub mark is an outline drawing after Lucide's former `github` icon (ISC License). The CV’s print button opens the browser’s print dialog, where visitors can choose PDF output. Each CV project links to its page on screen; the printout leaves those 作品の詳細 links out, since they can't be followed on paper, and prints other links, such as the email address, as plain black text without an underline.

## Content provenance

Content was adapted from the user’s revised resume, resume PDF, scholarship presentation, and direct clarifications in the conversation (October 2026). Original documents were not uploaded to the site. Full address, phone number, student number, and reference contact details are excluded.

The English home page was translated from the user's latest Japanese home page copy. These edits supplied the Mind Canvas project name, study abroad at the University of Queensland in Brisbane, reflection on auditing classes at NUS, and squash administration/publicity duties, tournaments, and weekly practice with students from other universities. The scholarship introduction and its program link are available in both languages.

The profile portrait in the About section was supplied by the user for this purpose. `public/images/profile-photo.png` preserves the uploaded photo without alteration. The pages load `public/images/profile-photo.webp`, an optimized copy at the same 800×800 size, in both language versions. CSS displays it in a circular crop.

The user supplied a campus photo featuring the #NUS sign and stated that they attended classes on financial engineering and artificial intelligence at the National University of Singapore. This experience is included in both language versions of the activities section and CV. No date, credit, qualification, formal enrollment, or exchange-program status is inferred. `public/images/nus-campus.webp` is an optimized copy of the supplied photo; the original upload is unchanged.

The user supplied a photo taken at an official squash match (17 November 2026) for the squash story in the activities section. `public/images/squash-match.webp` is a re-encoded copy at the supplied 1016×1242 size; its content is unchanged. No venue, date, opponent, or result is stated. Clicking the photo plays the archived stream the user supplied (https://www.youtube.com/live/P15EQXnLZdU, published by Squash Supporter) in a dialog through a `youtube-nocookie.com` embed that is only loaded on click; without scripting the link opens YouTube in a new tab. The stream’s own title is shown as the link text. No start time is set, so playback begins at the start of the stream.

- Mind Canvas (discussion-support AI): a team hackathon prototype. Sota’s contribution is frontend development, implementing the two-person design team’s screens, and the final presentation/demo (per the user’s October 2026 notes). The case study’s design decisions describe the mind-map canvas, three-column layout, and AI summary/alignment feedback visible in the supplied screenshot.
- Learning Deck: the user supplied https://learning-deck-4298692b.web.app/ and a screenshot of the home screen, and identified Flutter as the development framework. Its public UI was inspected on 17 October 2026: deck/card creation, review, multiple-choice and typed-answer tests, learning indicators, analytics navigation, and a notice that learning data is stored on the current device. The portfolio lists Flutter, Dart, and Firebase Hosting. `public/images/learning-deck.png` is the supplied screenshot, copied without visual alteration. The user’s October 2026 notes state that the friend conversation motivated the project, that the review scheduler implements the FSRS algorithm, and that the design drew on Material Design 3. No user counts, learning gains, cloud synchronization, or native mobile release is claimed.
- つづトレ (Tsuzutore): a home workout timer and habit app for Android built with Kotlin, Jetpack Compose, Room, and DataStore, added in November 2026 at the user's request. The case study is based on the project's own README and the public repository https://github.com/genin753/tsuzutore-android (version 1.3.0, 26 November 2026): no account, ads, purchases, or server; tap-to-complete sets with optional rep logging; a first-week mode; a foreground-service timer timed from elapsed time; the “dark athletic” design built on Material Design 3; more than 100 unit tests; and a PC debug build that shares the app's screen code. The three screens in `public/images/tsuzutore-*.webp` are lossless WebP copies of the screens that PC build exports at phone size (824×1784px); their content is unchanged. The background follows the user's own account (26 November 2026): they could not keep up their own training and wanted to build a training-assist app that raises motivation. The reflection paragraph connects that to the project's history (a review-driven fix release and two redesigns). No downloads, user counts, store release, or on-device results are claimed. Because it is a solo project, its second case-study section is titled 個人開発で取り組んだこと (Solo development) instead of 自分の担当 (My role), at the user's request; the label comes from `contributionLabels` in `src/data/projects.ts`. It is also listed in the CV's projects and technical skills.
- Allergy UI/UX: university coursework; Sota led a five-person team, handled overall development with HTML/CSS/JavaScript because no other member had development experience, coordinated progress, and presented the proposal (per the user’s October 2026 notes). The case study describes the 14-allergen selection that hides matching menu items, as shown on the public site. The user supplied the live project URL, https://t-box.f5.si/. Its public screen was captured on 15 October 2026 and is used on the home page and case study, with a direct external link. The screen shows a T BOX cafeteria menu with allergen-selection controls. The screenshot is documentary; it does not imply that Sota built every part of the underlying cafeteria website.
- Kaggle is described as current learning, with no rankings or awards claimed.
- This portfolio is also listed as a project, with an actual 1440×900 capture of its Japanese home page in `public/images/portfolio-desktop.webp` (recaptured from the static build on 17 November 2026, after the redesign). Its case study describes the Astro implementation, visual design, manual language switch, responsive layout, and accessible interactions present in the source; no audience or performance results are claimed.
- No HPC or parallel-programming experience, ACM selection, or unverified project results are claimed.
- The AI screenshot, hackathon group photograph, and Brisbane photograph come from the supplied presentation. The cafeteria screenshot was captured directly from the user-provided public site and converted to WebP without changing its content. Images are not generated.

Edit the home copy in `src/components/Home.astro`, case studies in `src/data/projects.ts`, and CV copy in `src/components/CV.astro`.

## Design references

- [and inc.](https://and-dsgn.com/) — the overall attitude: few elements at a large scale, black and white with flat colour, a giant background word that slides with the scroll
- [Haruta Isoda’s portfolio](https://isodaharuta.com/) — the hero’s composition (a large central mark, a vertical Japanese name)
- [Digital Agency design system overview](https://www.digital.go.jp/policies/servicedesign/designsystem) and its [foundations](https://design.digital.go.jp/dads/foundations/): [color](https://design.digital.go.jp/dads/foundations/color/), [typography](https://design.digital.go.jp/dads/foundations/typography/), [layout](https://design.digital.go.jp/dads/foundations/layout/), [spacing](https://design.digital.go.jp/dads/foundations/spacing/), [link text](https://design.digital.go.jp/dads/foundations/link-text/)
- [SmartHR Design System](https://smarthr.design/)
- [Lucide for Astro](https://lucide.dev/guide/astro)

The visual direction is “simple and bold”. The hero keeps the earlier layout — the SH mark in the centre, the name set vertically in katakana, small labels at the edges — but the mark is drawn with heavy strokes and sits on a sky-blue disc. While the hero is pinned, scrolling grows the disc until it fills the screen and a short English statement (“Learning by building. Designing for people.”) appears in both language versions; the page then continues into About. The SH linework in `PersonalMark.astro` is original vector artwork (its `bold` option thickens the same strokes); no illustrations, photographs, logo, or biography were copied from the reference sites.

The palette is off-white and black with one accent, sky blue (`#a0d8ef`); each project also has a flat colour block behind its screenshot. つづトレ's block uses the app's own yellow-green (`#d4ff3a`), as the user asked. Headings and Latin text use Outfit, Japanese text uses Zen Kaku Gothic New (both requested from Google Fonts with system fallbacks). Section titles are large lowercase words. Work and Contact sit on black; in Work a giant, low-contrast phrase slides horizontally behind the projects as the page scrolls.

DADS remains the foundation for readability and interaction: 8px-based spacing, underlined text links, minimum 44px targets, and yellow/black focus indicators. This is an independent personal portfolio and does not claim official affiliation or conformance certification.

The About section pairs the name and profile facts with a large circular portrait on an offset sky-blue disc. On mobile, the reading order is name, portrait, profile facts, then introduction.

`src/styles/global.css` defines the shared foundations, home composition, responsive layouts, and reduced-motion behavior. `src/styles/interior.css` styles the case studies and printable CV. Lucide icons are rendered as SVG at build time; decorative icons are hidden from assistive technology. The header takes the colours of the section beneath it. While the hero is pinned, the statement layer lies over it with `pointer-events: none`, so the hero's mail and CV icons stay clickable. When reduced motion is requested (or scripts are unavailable), the hero is not pinned: the statement is shown as a plain sky-blue block below it, and entrance and scroll-linked animations are disabled.

`src/components/ProjectPreview.astro` picks each project's frame. `src/components/WebsitePreview.astro` presents the cafeteria, Learning Deck, and portfolio screenshots in compact previews on the home page and at their full aspect ratios on the case studies. つづトレ, a phone app, instead shows three phone screens side by side on an off-white 3:2 panel, with the middle screen raised. The frames are HTML/CSS. The underlying sites are not embedded in iframes. External project links open in a new tab, include `noopener noreferrer`, and are labeled for assistive technology.

## Validation

`npm run build` generates every static route. `npm run verify` checks Japanese default pages, English routes, legacy Japanese aliases, per-page language switches, language-preserving navigation, canonical and language-alternate metadata, local links and fragment targets, single H1/main landmarks, image alternatives and dimensions, duplicate IDs, private-data exclusions, and key text/background contrast ratios. It does not replace browser testing. The About redesign was rendered in a local headless Chrome browser from the static build at widths of 320, 390, 768, 961, and 1440px in both languages, and desktop/mobile screenshots were visually reviewed. The translated English home page was additionally checked at 320, 390, and 1440px across About, Work, and Experience, with a Japanese 320px regression check. All four final views had no horizontal overflow or runtime/network errors, loaded all six images, and rendered the scholarship link correctly. The narrow Work cards now shrink within their grid instead of widening the page. After the November 2026 redesign, the Japanese home page was reviewed in a browser at 1440×900, 1366×768 (hero) and 375×812, the English home page at 1440×900 and 375×812, and a case study, the CV and the 404 page at 1440×900; no horizontal overflow or console errors were found at 375px in either language. The sky-blue accent, the English statement and the squash photo tile were then checked on the Japanese home page at 1440×900 and 375×812.

The source is saved in the private GitHub repository `genin753/sota-hirose-portfolio` and published on Vercel at https://sota-hirose-portfolio.vercel.app/. The Vercel project is connected to the repository, so every push to `main` builds and deploys to production automatically. `.vercelignore` keeps local-only folders (design-review captures, old copies, archives) out of manual `vercel deploy --prod` uploads.
