# Beyond the Code

Mohamed Sayed Abdelkader’s portfolio follows a request from data structures to a .NET application, testing and access control. The eleven chapters share their content with a shorter recruiter view. The API and engineering demonstrations run locally in the browser.

![Journey opening](docs/desktop.png)

## Run locally

Use Node.js 24 and npm. In PowerShell, use npm.cmd if execution policy blocks npm.ps1.

```sh
npm ci
npm run dev
```

Open [the journey](http://localhost:5173/MYPortfolio/) or [the recruiter view](http://localhost:5173/MYPortfolio/?view=recruiter). Use Ctrl/Cmd + K for commands. Arrow keys navigate documents, + and - zoom, and Escape closes the dialog. Swipe horizontally at the default scale to move between documents.

## Production and verification

```sh
npm run build
npm test
npm run preview
```

Build output goes to `dist/`. The preview URL usually uses port 4173 and the same /MYPortfolio/ prefix. Serve over HTTP. The test suite starts its own preview on 127.0.0.1 port 4197 and runs Playwright against installed Google Chrome. Run the build first. Tests refresh captures in `docs/`. After reviewing the social crop, copy `docs/social.jpg` to `public/social.jpg` and rebuild if the design changes.

## Structure

| Path | Responsibility |
| --- | --- |
| index.html, script.js, style.css | Metadata, navigation, preferences, chapter layouts and recruiter view |
| src/data.js | Curated profile, skills, timeline, case studies, documents and role associations |
| src/system.js, src/diagrams.js | Isometric system, scroll interpolation, monogram and project illustrations |
| src/labs.js | Sorting, relational example, HTTP lifecycle, architecture, tests and defensive controls |
| src/library.js | Dialogs, API, gallery, role selector and document viewer |
| scripts/assets.js | Discovery, duplicate checks, role references, generated src/assets.json and Vite staging |
| scripts/previews.py | Offline page previews and thumbnails |
| scripts/test.js | Browser checks and screenshots |
| MyCV, MYCertificant | Reviewed originals alongside any local candidates |
| public/previews | Pre-rendered WebP files used by the viewer |
| MYImages, Education, root PDFs and repository exports | Preserved source material. Cinematic mode uses three selected photos. The root PDFs and repository exports stay outside the production build |

## Content audit

The previous site used plain HTML, CSS and JavaScript, a typing effect, particle canvas and hover-driven effects. It exposed one backend download and two credentials. Fixed viewport widths, a custom lightbox, limited keyboard behavior and missing reduced-motion rules informed the redesign. Repository links previously labeled as demos are labeled as repositories. The original site files are backed up locally in ignored `tmp/`.

Reviewed eight PDFs by extracting their text, plus four certificate images, six personal/event images and three campus images. There were no application screenshots. The technical drawings illustrate behavior. The SQL example is a simplified teaching model. The engineering examples use illustrative data.

### Resumes

Each filename below follows `MyCV/Mohamed_Sayed_Abdelkader`. Append the indicated suffix including the extension. Use the role ID with `?view=recruiter&role=qa` or another listed value.

| Role ID | File suffix | Evidence in the summary |
| --- | --- | --- |
| backend-dotnet | .pdf | ASP.NET Core Web API, C#, EF Core, SQL Server |
| software-engineer | _Software_Engineering_CV.pdf | Junior software engineering, SOLID and integration tests |
| qa | _Software_Testing_QA_CV.pdf | Postman, test cases and automated tests |
| appsec | _Application_Security_CV.pdf | Internship focus, JWT, ownership and file validation |
| database | _Database_Development_CV.pdf | Relational modeling, SQL Server and migrations |
| support | _Application_Support_CV.pdf | Debugging, structured logs and health checks |

The two root versions, `Mohamed_Sayed_Backend_Engineering.pdf` and `Mohamed_Sayed_Backend_Engineering (1).pdf`, are distinct one-page backend variants with the same July 2026 PDF modification timestamp. They overlap with the two-page backend CV, which includes the September bootcamp and more recent projects. They remain archived. None of the six selected roles was ambiguous. Their PDFs lack reliable modification dates. No general CS resume was found.

The original PDFs include phone and email details. The website uses email, GitHub and LinkedIn. Original downloads and their previews retain the contact details supplied in the documents. The institution name follows the owner’s brief and previous website. The PDFs use a different English expansion. Older training dates and freelance claims conflict with or are absent from the six selected CVs. The timeline uses the matching 2026 training dates and treats Amazon ICQA as operations employment. No separate university graduation project or teaching appointment was substantiated.

### Certificates

| ID | Document | Issuer | Issue | Verification |
| --- | --- | --- | --- | --- |
| ocfa | Cybersecurity Fundamentals Associate | OPSWAT Academy | 2026-10-25 | [Stm04cHnFw](https://learn.opswatacademy.com/certificate/Stm04cHnFw) |
| icip | Introduction to Critical Infrastructure Protection | OPSWAT Academy | 2026-10-13 | [I1Dr81uJvA](https://learn.opswatacademy.com/certificate/I1Dr81uJvA) |
| digitera | DIGITERA Technical Track | iCareer and Plan International Egypt | September 2026 | No ID or URL visible |
| dotnet | Back-End (.NET) Diploma | EraaSoft Academy | 2026-07-25 | No ID or URL visible |

The OPSWAT documents read “Mohamed Sayed”, DIGITERA reads “Mohamed Sayed Abdelkader Sayed”, and EraaSoft reads “Mohamed Sayed Abdelkader”. All four images are distinct. Event photos showing a certificate were excluded from the credential count. The CVs mention Network+, CLS SQL Server administration and CodeAlpha. No separate certificate files were found for them. Course mentions alone do not establish certification.

### Project and link review

The six case studies draw on the CVs, repository exports and source code. Shatbly appears as Shtbly in the CV and Servers-Booking-Platform on the owner’s GitHub. [Smart Attendance System](https://github.com/MoSayed335/student_attendance) is a Flutter and Dart prototype with timed check-ins, correction requests and in-memory sample data. LostAndFound.API and JobApplication.API are distinct bootcamp projects. The other two cases cover Ecommerce-API and Cinema. The [repository inventory](clean_repos.json) preserves other projects and exercises. The gallery prioritizes projects with specific implementation evidence.

HTTP checks returned 200 for the six linked repositories, GitHub and LinkedIn profiles, both printed OPSWAT URLs and the existing portfolio. HTTP success confirms reachability only. The alternate Ahmedweb22 booking link, CodeAlpha_JobBoardPlatform, API-Review, Shatbly_API and Exams_Manegment_System timed out during the audit. E-commerce2 returned 504. No independently verified live application demo was available.

## Maintenance

Treat source data as trusted editorial content. Review documents for personal details before placing them in a public repository. A public repository exposes tracked files independently of Pages. Keep pending documents outside version control.

1. **Certificate** — Review the original, then put it in MYCertificant. Add a row to certificates in src/data.js matching the field order in its map callback. Use a stable lowercase ID, ISO date at the known precision, exact recipient and sourced issuer. Add any known credential ID and expiration. For issuers other than OPSWAT, set their actual verification URL in the mapping. Update featured IDs and related roles as appropriate. Discovery lists unregistered files without including them in the staged site.
2. **Resume** — Read the summary and verify its target role. Add a unique PDF under MyCV, then a resumes entry with a unique slug, suffix, focus, skills, related project and certificate IDs, and accent. Adapt the file mapping for filenames outside the convention. Role links, buttons, recruiter view and API derive from the same record.
3. **Previews** — After changing a document, install Python dependencies with `python -m pip install pymupdf Pillow` and run `python scripts/previews.py`. If replacing a PDF with fewer pages, remove surplus numbered previews for that ID. Keep reviewed previews in version control. Standard builds use these assets without requiring Python. Restart Vite after changes to document records and repeat the production checks.
4. **Project** — Add a projects row in src/data.js in display order. Supply the exact repository slug, three flow labels, supported role, problem, implementation, takeaway and relevant perspectives. Add a matching SVG path to src/diagrams.js. Reference the ID from the relevant resumes. Review new claims against the source material.
5. **Metadata** — Keep index.html, public/sitemap.xml, public/robots.txt and vite.config.js synchronized when the canonical URL changes. GitHub Pages project sites cannot control the domain-root robots file.

## GitHub Pages

The Publish portfolio workflow builds with Node.js 24 on each push to main. Only dist is deployed to GitHub Pages. Manual runs are also available in Actions. Keep Settings → Pages → Source set to GitHub Actions. Review new originals and add explicit exceptions in .gitignore before tracking them. Check [Classic](https://mosayed335.github.io/MYPortfolio/), [Recruiter](https://mosayed335.github.io/MYPortfolio/?view=recruiter) and [Cinematic](https://mosayed335.github.io/MYPortfolio/?mode=cinematic) after publication.

## QA and limits

The production build and Chrome tests passed at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Checks include chapter scrolling, horizontal overflow, sorting, SQL examples, five request outcomes, layer switching, validation, access controls, project perspectives, gallery filters, all ten original downloads compared byte for byte, page decoding, keyboard navigation, API execution, JSON copying, themes, motion and six recruiter URLs. The suite monitors browser console errors and failed HTTP responses. There was no previous automated suite.

Desktop Chrome emulation does not establish physical touch behavior, Safari or Firefox compatibility, performance on the specified laptop, Lighthouse scores or WCAG conformance. The site uses JavaScript. PDF previews are generated images with links to the source documents for selectable text. No external services receive simulation data.

[Mobile opening](docs/mobile.png) · [Mobile schema](docs/mobile-blueprint.png) · [Database](docs/blueprint.png) · [Request path](docs/engine.png) · [Projects](docs/projects.png) · [Credentials](docs/credentials.png) · [Resumes](docs/resumes.png) · [Recruiter view](docs/recruiter.png) · [Closing](docs/closing.png)


## Inside My Mind

[Open Cinematic mode locally](http://localhost:5173/MYPortfolio/?mode=cinematic) after starting Vite. The homepage keeps Classic mode as the default. Choose **Enter Cinematic Experience** below its primary actions, or use Ctrl/Cmd + K in either existing view. The remote can return to Classic or open Recruiter mode.

### Controls

- Skip the intro now or remember the choice. People who prefer reduced motion start in the room. Replay is available on the remote.
- Click a monitor or use the channel selector. Left and right arrows and horizontal swipes move between channels. Press Enter from the room or use the entry button. Escape closes an open panel, returns to the room, then exits.
- Select BYTE for local explanations and project, document or resume suggestions. Dialogue is written in the repository. Sound and browser narration are opt-in on each visit. Speech availability, pronunciation, latency and offline operation depend on the browser and installed voices.
- Choose Guided tour to play the sequence through the closing MS mark. Use the playback bar to pause, resume, replay, skip, step back or end it. Space toggles playback when focus is outside a form control.
- Open Remote for captions, automatic dialogue, BYTE visibility and graphics. Use Low for a smaller pixel budget or 2D for the lightweight version. Settings other than audio use local storage.

### Implementation

The homepage retains its DOM and scroll state while the cinematic layer is active. Exiting unloads the layer and restores interaction with the original site. The cinematic entry and Three.js renderer are separate dynamic imports. A browser without WebGL 2 can still use the local guide, channel controls, labs and portfolio viewers.

| Module under src/cinematic | Purpose |
| --- | --- |
| index.js, film.css | Mode lifecycle, film controls, local conversations, timeline, simulations and 2D fallback |
| kit.js, renderer.js | Camera paths, viewport and pixel budget, ray picking, geometry and material caching, instancing and cleanup |
| brain.js | Folded cortical point cloud, neural passage and shader interpolation into MS |
| room.js | Curved monitor array, generated screen textures, moving signals, room geometry and lighting |
| byte.js, audio.js | Procedural companion, gestures, synthesized cues and optional speech |
| guide.js, worlds.js | Channel metadata, narration, related work and ten scene builders |

The live records come from src/data.js, src/labs.js and the reviewed document manifest. Gallery previews use the original campus, cohort and training ceremony photographs plus the existing document previews. The portfolio has no verified live app demos or application screenshots. Project installations show conceptual flow drawings and link to their repositories. Update the channel associations in guide.js if a referenced project or role ID changes.

### Verify the optional mode

Run npm run build before these commands. Installed Google Chrome is required.

- npm test runs the existing Classic and Recruiter checks.
- npm run test:film uses port 4198 to test the cinematic flow, downloads, mobile controls, quality settings, fallback and repeat entry. It refreshes screenshots in docs/film.
- npm run test:tour uses port 4199 to watch a complete guided tour, record elapsed time and confirm all ten chapter names. Run it by itself when measuring timing.

The production build emits a size advisory for the optional Three.js chunk. It is approximately 537 kB minified and 141 kB gzip. The initial page does not request it. The renderer uses a capped pixel ratio, emissive accents, low-cost glow sprites and material highlights. It skips heavyweight screen-space reflections and full-frame bloom. Only the active environment and BYTE are drawn. The 2D alternative deliberately replaces spatial navigation with controls, text, diagrams and document previews.

[Classic before](docs/film/before.png) · [Classic after](docs/film/classic.png) · [Brain](docs/film/brain.jpg) · [Neural path](docs/film/pathway.jpg) · [Control room](docs/film/room.jpg) · [BYTE](docs/film/guide.jpg) · [Request simulation](docs/film/backend.jpg) · [Mobile room](docs/film/mobile-room.jpg) · [Mobile database](docs/film/mobile-world.jpg) · [Closing](docs/film/ending.jpg)

See the [cinematic implementation and testing report](docs/film/REPORT.md) for the full screenshot index and measured limitations. Run `node scripts/film-lifecycle.js` after a build for the separate five-cycle retained-container check on port 4201.
