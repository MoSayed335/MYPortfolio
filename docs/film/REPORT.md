# Inside My Mind

The optional experience runs from [the local cinematic URL](http://localhost:5173/MYPortfolio/?mode=cinematic). The default URL still opens [Classic](http://localhost:5173/MYPortfolio/), and [Recruiter](http://localhost:5173/MYPortfolio/?view=recruiter) is still directly accessible. The source remains in the existing project. No repository push or deployment was performed.

![Ten physical monitors in the control room](room.jpg)

## What changed

A dynamic import starts a separate cinematic layer. It preserves the original page and scroll position underneath, and exits through a persistent button. The opening scene uses a procedural folded point cloud, a spline camera and light pulses. The renderer draws the active environment and the articulated BYTE companion. The ten monitors use original canvas textures with animated indicators. A final point interpolation resolves the brain into MS.

BYTE uses a local dialogue library, with gesture states, quick actions and optional browser speech. Audio starts muted and is synthesized locally. The gallery and document channels use the same curated data, document viewer, role PDFs and case studies as Classic. The project screens use explanatory diagrams. No project screenshots or live demo URLs were verified.

## Visual review

| Scene | Capture |
|---|---|
| Classic | [Desktop before](before.png) · [Desktop after](classic.png) · [Mobile before](mobile-before.png) · [Mobile after](mobile-classic.png) |
| Opening | [Brain](brain.jpg) · [Neural pathway](pathway.jpg) |
| Navigation | [Room](room.jpg) · [Mobile room](mobile-room.jpg) · [BYTE conversation](guide.jpg) |
| Channels 01–03 | [Story](channel-1.jpg) · [Computer science](channel-2.jpg) · [Database](channel-3.jpg) · [Mobile database](mobile-world.jpg) |
| Channels 04–07 | [Request](backend.jpg) · [Server room](channel-4.jpg) · [Architecture](channel-5.jpg) · [QA](channel-6.jpg) · [Security](channel-7.jpg) |
| Channels 08–10 | [Projects](channel-8.jpg) · [Certificates](channel-9.jpg) · [Resumes](channel-10.jpg) |
| Ending | [MS monogram](ending.jpg) |

The desktop Classic screenshot comparison at 1440 × 900 found no pixels changing by more than ten levels per RGB channel outside the new entry control. On mobile the button occupies a new row above the existing shortcuts.

## Verification on 13 December 2026

- The static build succeeded with /MYPortfolio/ as its base. Chrome requested the Three.js renderer only after activation. The separate renderer chunk is about 537 kB minified and 141 kB compressed with gzip, above Vite’s 500 kB minified advisory.
- The Classic and Recruiter suite passed at nine viewport widths from 320 to 1920 pixels.
- The cinematic suite exercised physical monitor selection, the ten environments, keyboard navigation, BYTE actions, simulated requests and validation, project links, previews, download integrity, mobile layout, graphics presets, no-WebGL fallback, mode switching and repeated exits. Each of the six CVs and four credentials matched its source file byte for byte. The six featured GitHub repository URLs returned HTTP 200, including one retry for JobApplication.API.
- The timed Chrome tour visited all ten chapters and reached the final title in approximately 81 seconds. The test measures from Play through 5.5 seconds in the ending scene. Initial download time is excluded.
- A heap snapshot identified a shared sprite geometry retaining WebGL contexts. Disposing it on renderer teardown removed that reference. Five post-fix entry/exit cycles after warm-up each ended at 3,035 DOM nodes, 38 listeners and zero retained cinematic roots after forced garbage collection. Sampled JS heap increased from 5.02 to 5.32 MiB during these runs. This short check cannot establish long-term GPU memory stability.
- For a repeatable check, run `npm run build`, `npm test`, `npm run test:film`, `npm run test:tour`, and `node scripts/film-lifecycle.js` sequentially. The lifecycle probe uses Chrome DevTools Protocol on a local test page. See the [maintenance guide](../../README.md) for setup and controls.

## Limits

Chrome was tested headlessly with software WebGL permitted. Short desktop samples in the initial browser checks reached roughly 50–60 animation callbacks per second in the opening and room. These samples do not establish GPU throughput or stable performance on the target i5 laptop. Reduced motion intentionally caps updates. No physical phone, Firefox, Safari, installed speech voice or audio output was independently evaluated. The lightweight fallback retains controls and content, with a simplified visual treatment. The optional mode requires its JavaScript assets to load before it can run.
