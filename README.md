# TutSearch Open Tutorial Directory (120 Vetted Sites)

Open-source JSON and Markdown mirror of the curated developer, design, 3D, AI, SEO, and creative tutorial index hosted at **[TutSearch](https://tutsearch.net/)**.

- **Live instant search:** [TutSearch](https://tutsearch.net/)
- **Full interactive directory:** [TutSearch 120 Best Tutorial Sites](https://tutsearch.net/list-of-tutorial-sites)
- **Original 2026 field guides:** [TutSearch Guides](https://tutsearch.net/guides)
- **Free browser micro-tools:** [WCAG 2.2 Contrast & OKLCH Checker](https://tutsearch.net/tools/contrast-checker) · [SERP & 2026 Schema Previewer](https://tutsearch.net/tools/meta-schema-preview)
- **Archived DOI dataset (Springer Nature Figshare):** [10.6084/m9.figshare.35510917.v1](https://doi.org/10.6084/m9.figshare.35510917.v1) ([Figshare record](https://figshare.com/articles/dataset/TutSearch_Curated_Web_Development_Accessibility_and_Technical_SEO_Tutorial_Directory_2026_Open_Dataset_/35510917))
- **Open-source index (LibHunt):** [TutSearch Directory on LibHunt](https://www.libhunt.com/r/tutsearch-directory)
- **Interactive data visualization (Tableau Public):** [TutSearch 2026 Curated Web-Dev & SEO Tutorial Directory](https://public.tableau.com/app/profile/tutsearch.directory/viz/TutSearch2026CuratedWeb-DevSEOTutorialDirectory/Sheet1)

## Why this dataset exists

Originally launched in 2008 as `tutsearch:: Tutorial Search` and rebuilt from scratch in December 2026, TutSearch filters out SEO content farms and indexes active, high-signal publishers with working examples. This repository publishes `sites.json` under the MIT license so learners, educators, and tool builders can inspect the dataset or open a Pull Request to suggest an actively maintained tutorial publisher.

## Dataset Files & Validation

- [`sites.json`](./sites.json) — 120 vetted tutorial publishers across 9 disciplines (HTTPS-verified, pricing, skill level, tags).
- [`tools.json`](./tools.json) — Metadata for TutSearch's free zero-login browser tools including [WCAG 2.2 Contrast & OKLCH Checker](https://tutsearch.net/tools/contrast-checker) and [SERP & 2026 Schema Previewer](https://tutsearch.net/tools/meta-schema-preview).
- [`benchmarks-2026.json`](./benchmarks-2026.json) — Structured 2026 Core Web Vitals, Schema.org, Evergreen CSS, and WCAG 2.2 reference baselines.
- [`scripts/validate.mjs`](./scripts/validate.mjs) — Zero-dependency Node validator (`node scripts/validate.mjs`) for checking Pull Requests.

## Editorial Standards

- Actively maintained documentation, courses, or reference tutorials with real examples.
- Clean HTTPS access; no paid placements, link exchanges, or scraped aggregator portals.
- Suggest additions via Pull Request to `sites.json` or via the [TutSearch submission form](https://tutsearch.net/submit).

## Curated Directory Snapshot (`120` sites across `9` disciplines)

### CSS & Layout (15 sites)

- [MDN Web Docs — CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) *(Free · All levels)* — Authoritative property specifications, interactive live boxes, and structured CSS learning pathways.
- [web.dev — Learn CSS](https://web.dev/learn/css) *(Free · All levels)* — Step-by-step evergreen CSS course covering box model, logical properties, cascade layers, and modern colour spaces.
- [CSS-Tricks](https://css-tricks.com) *(Free · All levels)* — Long-running front-end reference famous for its visual Flexbox and CSS Grid almanacs and practical layout snippets.
- [Josh W. Comeau](https://www.joshwcomeau.com/tutorials/css/) *(Freemium · Intermediate)* — Interactive essays with live sliders that unpack stacking contexts, CSS Grid mental models, and fluid shadows.
- [ModernCSS.dev](https://moderncss.dev) *(Free · Intermediate)* — Stephanie Eckles’s practical recipes replacing legacy CSS hacks with modern subgrid, container queries, and custom controls.
- [Every Layout](https://every-layout.dev) *(Freemium · Intermediate)* — Algorithmic, breakpoint-free layout primitives (Stack, Cluster, Sidebar, Switcher) built around intrinsic web design.
- [Ahmad Shadeed — Defensive CSS](https://ishadeed.com) *(Free · Intermediate)* — Deep visual walkthroughs of real-world edge cases: overlong titles, RTL layouts, sticky headers, and container queries.
- [Kevin Powell — CSS Tutorials](https://www.kevinpowell.co) *(Freemium · All levels)* — Clear video and written walkthroughs focused on semantic CSS, custom properties, and responsive layout craft.
- [Grid by Example](https://gridbyexample.com) *(Free · All levels)* — Rachel Andrew’s focused library of live CSS Grid patterns, subgrid demos, and short concept videos.
- [Smashing Magazine — CSS](https://www.smashingmagazine.com/category/css/) *(Free · Intermediate)* — In-depth editorial guides on CSS architecture, print stylesheets, typography, and progressive enhancement.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) *(Free · All levels)* — Fast utility reference covering Tailwind v4 CSS-first configuration, theme variables, and responsive grid utilities.
- [Piccalilli](https://piccalil.li) *(Freemium · Intermediate)* — Andy Bell’s front-end publication dedicated to CUBE CSS, fluid type scales, and resilient HTML/CSS foundations.
- [CSS { In Real Life }](https://css-irl.info) *(Free · Intermediate)* — Michelle Barker’s tutorials exploring creative CSS layout, scroll-driven animations, masking, and colour functions.
- [Flexbox Froggy](https://flexboxfroggy.com) *(Free · Beginner)* — 24-level interactive puzzle game that builds instant muscle memory for align-items, justify-content, and flex-direction.
- [Scroll-Driven Animations Demos](https://scroll-driven-animations.style) *(Free · Intermediate)* — Bramus Van Damme’s interactive visual demos and spec breakdowns for native CSS animation-timeline and view().

### JavaScript & TypeScript (16 sites)

- [The Modern JavaScript Tutorial](https://javascript.info) *(Free · All levels)* — Comprehensive, cleanly structured textbook covering core JS, async/await, browser DOM events, and modules with exercises.
- [MDN Web Docs — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) *(Free · All levels)* — Canonical API documentation and browser compatibility tables for ECMAScript, Fetch, Web Animations, and Web APIs.
- [TypeScript Official Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) *(Free · All levels)* — Clear explanations of type narrowing, generics, mapped types, and strict compiler configuration with a live playground.
- [Total TypeScript](https://www.totaltypescript.com/tutorials) *(Freemium · Intermediate)* — Matt Pocock’s practical exercises and concise tips for solving real-world TypeScript inference and React typing problems.
- [React Official Learn Guide](https://react.dev/learn) *(Free · All levels)* — Interactive sandboxes teaching modern React state management, effects without pitfalls, and component composition.
- [Astro Documentation & Tutorial](https://docs.astro.build/en/tutorial/0-introduction/) *(Free · Beginner)* — Hands-on guide to building zero-JS-by-default content sites, islands architecture, and static deployments.
- [freeCodeCamp](https://www.freecodecamp.org/learn) *(Free · Beginner)* — Project-based browser curriculum covering JavaScript algorithms, front-end libraries, data visualisation, and testing.
- [The Odin Project](https://www.theodinproject.com) *(Free · Beginner)* — Full-stack open-source curriculum emphasising real local tooling, Git discipline, and portfolio-grade builds.
- [Patterns.dev](https://www.patterns.dev) *(Free · Intermediate)* — Visual handbook of rendering, design, and performance patterns for JavaScript, React, and modern web apps.
- [Eloquent JavaScript](https://eloquentjavascript.net) *(Free · Intermediate)* — Marijn Haverbeke’s classic free online book with runnable code blocks covering higher-order functions, Canvas, and Node.
- [Svelte Interactive Tutorial](https://svelte.dev/tutorial/svelte/welcome-to-svelte) *(Free · All levels)* — Split-screen in-browser tutorial teaching reactive runes, transitions, and SvelteKit routing step by step.
- [Vue.js Interactive Guide](https://vuejs.org/tutorial/) *(Free · All levels)* — Live browser SFC playground stepping through the Composition API, computed state, and slots.
- [2ality — JavaScript & More](https://2ality.com) *(Free · Advanced)* — Dr. Axel Rauschmayer’s deep technical analyses of new ECMAScript proposals, TypeScript internals, and Node tooling.
- [web.dev — Learn JavaScript](https://web.dev/learn/javascript) *(Free · Beginner)* — Structured introduction to JS primitives, prototypes, closures, and collections written for clarity.
- [Astro Tips & Recipes](https://docs.astro.build/en/recipes/) *(Free · All levels)* — Official bite-sized recipes for Astro View Transitions, Cloudflare adapters, RSS feeds, MDX, and custom sitemaps.
- [TypeScript Playground Examples](https://www.typescriptlang.org/play) *(Free · All levels)* — Interactive compiler sandbox with curated example programs demonstrating strict narrowing, utility types, and decorators.

### Web Design & UI/UX (14 sites)

- [Refactoring UI](https://www.refactoringui.com) *(Paid · All levels)* — Tactical visual-hierarchy, spacing, colour-scale, and component-polish playbook built specifically for developers.
- [Nielsen Norman Group Articles](https://www.nngroup.com/articles/) *(Free · All levels)* — Research-backed UX usability studies covering navigation, forms, mobile ergonomics, and information architecture.
- [Figma Learn](https://help.figma.com/hc/en-us/categories/360002051613) *(Free · All levels)* — Official guides to Auto Layout, component variants, variables/tokens, prototyping, and developer handoff.
- [Laws of UX](https://lawsofux.com) *(Free · Beginner)* — Concise visual reference of psychological principles—Fitts’s Law, Hick’s Law, Jakob’s Law—applied to interface design.
- [Inclusive Components](https://inclusive-components.design) *(Free · Intermediate)* — Heydon Pickering’s deep pattern guides for accessible menus, cards, tabs, modals, and data tables.
- [The A11Y Project](https://www.a11yproject.com) *(Free · All levels)* — Community-maintained WCAG checklist, colour contrast explainers, and practical assistive-technology tutorials.
- [Emil Kowalski — UI Animation Notes](https://emilkowal.ski/ui) *(Freemium · Intermediate)* — Design-engineering breakdowns of easing curves, spring physics, interruptible drawers, and tactile micro-interactions.
- [Design Systems Repo](https://designsystemsrepo.com) *(Free · Intermediate)* — Curated gallery of real production design systems, component specs, and token documentation from leading teams.
- [Butterick’s Practical Typography](https://practicaltypography.com) *(Free · All levels)* — Direct, opinionated rules on line length, leading, punctuation, hierarchy, and choosing readable typefaces.
- [Growth.Design Case Studies](https://growth.design/case-studies) *(Free · All levels)* — Interactive comic-style teardowns showing onboarding, pricing, and checkout UX friction on real products.
- [Codrops](https://tympanus.net/codrops/) *(Free · Advanced)* — Creative front-end tutorials and experimental UI demos featuring WebGL, SVG filters, and kinetic layouts.
- [Baymard Institute Articles](https://baymard.com/blog) *(Free · Intermediate)* — Large-scale usability benchmarks for e-commerce navigation, product pages, search UX, and checkout forms.
- [Smashing Magazine — UX & Design](https://www.smashingmagazine.com/category/ux-design/) *(Free · All levels)* — Long-form guides on design systems, accessibility audits, responsive tables, and user research workflows.
- [Motion.dev Documentation](https://motion.dev/docs) *(Free · All levels)* — Guides for spring physics, layout projection, gestures, and hardware-accelerated Web Animations API choreography.

### AI Tools & Engineering (13 sites)

- [Anthropic Prompt Engineering Guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) *(Free · All levels)* — Clear, empirical documentation on structured prompts, XML delimiters, tool use, evals, and agentic workflows.
- [Google AI for Developers (Gemini)](https://ai.google.dev/gemini-api/docs) *(Free · All levels)* — Tutorials on multimodal prompting, structured JSON outputs, function calling, and Search grounding with Gemini.
- [OpenAI Cookbook](https://cookbook.openai.com) *(Free · Intermediate)* — Runnable notebooks and engineering recipes covering embeddings, retrieval, eval harnesses, and structured extraction.
- [Hugging Face Learn](https://huggingface.co/learn) *(Free · Intermediate)* — Free hands-on courses covering transformers, diffusion models, fine-tuning, and open-weight AI agents.
- [DeepLearning.AI Short Courses](https://www.deeplearning.ai/short-courses/) *(Free · All levels)* — Focused 1–2 hour technical courses on agent evaluation, RAG pipelines, MCP servers, and AI coding workflows.
- [fast.ai — Practical Deep Learning](https://course.fast.ai) *(Free · Intermediate)* — Top-down, code-first machine learning course designed for working developers rather than pure theorists.
- [Simon Willison’s Weblog](https://simonwillison.net) *(Free · Intermediate)* — Practical field notes, CLI tools, and grounded testing of LLM capabilities, prompt injection defences, and SQLite.
- [Model Context Protocol (MCP) Docs](https://modelcontextprotocol.io/introduction) *(Free · Intermediate)* — Official specification and quickstarts for building MCP servers that connect AI assistants safely to local tools and APIs.
- [Vercel AI SDK Documentation](https://sdk.vercel.ai/docs) *(Free · Intermediate)* — TypeScript guides for streaming responses, structured object generation, and provider-agnostic AI interfaces.
- [Learn Prompting](https://learnprompting.org) *(Freemium · Beginner)* — Accessible primer on few-shot prompting, chain-of-thought verification, and practical workplace AI workflows.
- [Ollama Library & Guides](https://ollama.com/library) *(Free · All levels)* — Documentation and model cards for running open-weight language and vision models privately on your own machine.
- [Kaggle Learn](https://www.kaggle.com/learn) *(Free · Beginner)* — Bite-sized browser notebooks for Python, Pandas, SQL, and applied machine learning fundamentals.
- [Anthropic Cookbook](https://github.com/anthropics/anthropic-cookbook) *(Free · Intermediate)* — Production-tested code recipes for tool use, citation grounding, PDF/vision analysis, and automated evaluation suites.

### SEO, Performance & Analytics (13 sites)

- [Google Search Central Docs](https://developers.google.com/search/docs) *(Free · All levels)* — Primary source of truth for crawling, indexing, sitemaps, canonicals, and currently supported structured data.
- [web.dev — Core Web Vitals](https://web.dev/explore/learn-core-web-vitals) *(Free · All levels)* — Actionable engineering guides for diagnosing and fixing LCP, INP, and CLS using real CrUX field metrics.
- [LearningSEO.io](https://learningseo.io) *(Free · All levels)* — Aleyda Solis’s structured, vendor-neutral roadmap linking to the best free technical, content, and local SEO guides.
- [Schema.org Reference](https://schema.org) *(Free · Intermediate)* — Official vocabulary definitions for WebSite, Article, CollectionPage, LocalBusiness, and BreadcrumbList JSON-LD.
- [Ahrefs SEO Guides](https://ahrefs.com/blog/) *(Free · All levels)* — Data-driven walkthroughs of keyword research, internal linking, site migrations, and backlink auditing.
- [Screaming Frog Technical Guides](https://www.screamingfrog.co.uk/seo-spider/tutorials/) *(Free · Intermediate)* — Practical tutorials for auditing redirect chains, broken links, hreflang, XML sitemaps, and rendered JS DOMs.
- [DebugBear Web Performance Blog](https://www.debugbear.com/blog) *(Free · Intermediate)* — Deep waterfall analyses showing how preload hints, font loading, and script hydration affect real user speed.
- [Simo Ahava — Analytics & Tagging](https://www.simoahava.com) *(Free · Advanced)* — Technical guides on GA4 measurement, server-side Tag Manager, consent mode, and clean event schemas.
- [MeasureSchool Tutorials](https://measureschool.com/blog/) *(Freemium · Beginner)* — Step-by-step walkthroughs for configuring GA4 events, Looker Studio dashboards, and Search Console reporting.
- [Cloudflare Learning Center](https://www.cloudflare.com/learning/) *(Free · Beginner)* — Clear visual explainers on DNS, TLS/HTTPS, HTTP/3, edge caching, and CDN architecture.
- [Whitespark Local SEO Resources](https://whitespark.ca/blog/) *(Free · All levels)* — Evidence-based guidance on Google Business Profiles, local pack ranking factors, and citation hygiene.
- [CSS Wizardry — Web Performance](https://csswizardry.com/archive/) *(Free · Advanced)* — Harry Roberts’s forensic articles on head-tag ordering, cache-control headers, and sub-second page delivery.
- [Google Search Central Blog](https://developers.google.com/search/blog) *(Free · All levels)* — Official announcements on core updates, structured data retirements, AI Overviews crawling, and Search Console changes.

### Photoshop & Image Editing (12 sites)

- [Adobe Photoshop Learn & Support](https://helpx.adobe.com/photoshop/tutorials.html) *(Free · All levels)* — Official project files and guided walkthroughs covering Curves, colour enhancement, selections, and non-destructive editing.
- [PiXimperfect](https://www.piximperfect.com) *(Free · All levels)* — Unmesh Dinda’s clear, technique-first Photoshop tutorials on colour grading, skin retouching, blending modes, and masking.
- [PHLEARN Photoshop Tutorials](https://phlearn.com/free-tutorials/) *(Freemium · All levels)* — Studio-shot photography and Photoshop workflows for colour matching, frequency separation, and commercial lighting.
- [Photoshop Essentials](https://www.photoshopessentials.com) *(Free · Beginner)* — Long-standing step-by-step illustrated guides for layers, adjustment layers, colour correction, and saving web files.
- [Envato Tuts+ Design & Illustration](https://design.tutsplus.com) *(Free · All levels)* — Thousands of classic, illustrated Photoshop and graphic design tutorials covering photo effects, posters, and print prep.
- [PSD Vault](https://www.psdvault.com) *(Free · Intermediate)* — Creative photo manipulation, lighting adjustments, and textured typographic composition walkthroughs.
- [Spoon Graphics](https://blog.spoongraphics.co.uk/category/tutorials) *(Free · All levels)* — Chris Spooner’s illustrated Photoshop and Illustrator tutorials—one of the original Web 2.0 tutorial publishers still going strong.
- [Cambridge in Colour](https://www.cambridgeincolour.com/tutorials.htm) *(Free · Intermediate)* — Rigorous visual explainers on colour spaces (sRGB, Display P3), histograms, sharpening, and bit depth.
- [Affinity Photo Official Tutorials](https://affinity.serif.com/en-gb/learn/photo/desktop/) *(Free · All levels)* — Subscription-free photo editing walkthroughs covering live filters, RAW development, and colour grading.
- [GIMP Official Tutorials](https://www.gimp.org/tutorials/) *(Free · Beginner)* — Open-source image editing guides covering colour curves, batch exporting, and clean web asset compression.
- [web.dev — Image Optimisation Guide](https://web.dev/articles/choose-the-right-image-format) *(Free · All levels)* — Practical breakdown of AVIF, WebP, PNG, and SVG compression trade-offs when saving files for fast websites.
- [darktable User Manual & Colour Workflow](https://docs.darktable.org/usermanual/stable/en/) *(Free · Intermediate)* — Scene-referred RAW colour management, filmic RGB tone mapping, and non-destructive photo enhancement tutorials.

### Illustrator, Vector & Type (12 sites)

- [Adobe Illustrator Learn & Support](https://helpx.adobe.com/illustrator/tutorials.html) *(Free · All levels)* — Official Illustrator exercises on Bezier curves, Pathfinder, Shape Builder, and clean SVG export.
- [SVG-Tutorial.com](https://svg-tutorial.com) *(Free · Beginner)* — Interactive code-and-canvas lessons teaching hand-crafted SVG paths, viewBox math, gradients, and animations.
- [The Bézier Game](https://bezier.method.ac) *(Free · Beginner)* — Focused browser trainer that teaches clean pen-tool anchor placement in fewer nodes.
- [Google Fonts Knowledge](https://fonts.google.com/knowledge) *(Free · All levels)* — Illustrated glossary and editorial lessons on variable fonts, optical sizing, pairing, and web font performance.
- [Typewolf Guides & Resources](https://www.typewolf.com/guides) *(Freemium · All levels)* — Real-world web typography showcases, foundry guides, and practical typeface-pairing references.
- [Just Creative — Branding & Logo Guides](https://justcreative.com) *(Free · All levels)* — Jacob Cass’s brand-identity and logo design guides—an original web design authority that linked to TutSearch in its early years.
- [Inkscape Official Tutorials](https://inkscape.org/learn/tutorials/) *(Free · Beginner)* — Open-source vector design tutorials covering node editing, tracing bitmaps, and clean SVG output.
- [Vectornator / Linearity Academy](https://www.linearity.io/academy/) *(Free · Beginner)* — Step-by-step vector illustration, icon grid, and flat-shading lessons for Mac and iPad designers.
- [Streamline & Optical Icon Guides](https://www.streamlinehq.com/blog) *(Free · Intermediate)* — Practical articles on pixel-snapping 16px/24px icon grids, consistent stroke weights, and optical alignment.
- [Sara Soueidan — SVG & Accessibility](https://www.sarasoueidan.com/blog/) *(Free · Advanced)* — Deep technical articles on SVG coordinate systems, responsive viewBoxes, SVG filters, and accessible iconography.
- [I Love Typography](https://ilovetypography.com) *(Free · All levels)* — Type design history, letterform anatomy, kerning craft, and foundry interviews for graphic designers.
- [Affinity Designer Official Tutorials](https://affinity.serif.com/en-gb/learn/designer/desktop/) *(Free · All levels)* — Vector pen-tool craft, isometric 3D grids, artboards, and clean SVG/PDF export walkthroughs without subscriptions.

### Video, Premiere & Motion (14 sites)

- [Adobe Premiere Pro Learn & Support](https://helpx.adobe.com/premiere-pro/tutorials.html) *(Free · All levels)* — Official Premiere Pro guides for Lumetri colour, keyframed special effects, adjustment layers, and clean H.264/H.265 exports.
- [Blackmagic DaVinci Resolve Training](https://www.blackmagicdesign.com/products/davinciresolve/training) *(Free · All levels)* — Free official textbooks, project footage, and video lessons covering editing, Fusion VFX, Fairlight audio, and node grading.
- [Video Copilot Tutorials](https://www.videocopilot.net/tutorials/) *(Free · Intermediate)* — Andrew Kramer’s iconic After Effects compositing, tracking, and visual effects tutorials.
- [School of Motion Articles & Tutorials](https://www.schoolofmotion.com/tutorials) *(Freemium · All levels)* — Graph-editor easing, kinetic typography, After Effects expressions, and Cinema 4D fundamentals.
- [Blender Official Studio & Tutorials](https://www.blender.org/support/tutorials/) *(Free · All levels)* — Open-source 3D modelling, Cycles lighting, geometry nodes, and motion graphics training.
- [Remotion Documentation](https://www.remotion.dev/docs/) *(Free · Intermediate)* — Build programmatic videos, kinetic captions, and data-driven motion graphics directly in React and TypeScript.
- [Cinecom.net Video Effects](https://www.cinecom.net/premiere-pro-tutorials/) *(Free · Beginner)* — Creative Premiere Pro transitions, masking effects, and practical filmmaking techniques explained clearly.
- [Frame.io Insider](https://blog.frame.io) *(Free · Intermediate)* — Deep post-production guides covering codecs, proxy workflows, audio loudness (-14 LUFS), and colour pipelines.
- [Ben Marriott Motion Tutorials](https://www.benmarriott.com) *(Freemium · Intermediate)* — Frame-by-frame motion principles, textured 2D animation, and clean After Effects workflows.
- [Three.js Official Docs & Examples](https://threejs.org/docs/) *(Free · Intermediate)* — Interactive WebGL and WebGPU 3D graphics documentation, shaders, lighting, and hundreds of inspectable demos.
- [FFmpeg Official Wiki & Guides](https://trac.ffmpeg.org/wiki) *(Free · Intermediate)* — Exact command-line recipes for H.264/AV1 encoding, loudness normalisation, scaling, and lossless trimming.
- [Three.js Manual & Fundamentals](https://threejs.org/manual/) *(Free · Intermediate)* — Step-by-step live WebGL/Three.js lessons covering scene graphs, PBR materials, cameras, lighting, and shadow optimization.
- [WebGPU Fundamentals](https://webgpufundamentals.org) *(Free · Advanced)* — Hands-on WGSL shader and compute-pipeline tutorials explaining next-generation 3D graphics in modern browsers.
- [The Book of Shaders](https://thebookofshaders.com) *(Free · Intermediate)* — Interactive live-editable GLSL fragment shader chapters covering procedural noise, colour gradients, and generative art.

### Backend, Git & DevOps (11 sites)

- [Cloudflare Developers Docs](https://developers.cloudflare.com) *(Free · All levels)* — Guides for Cloudflare Pages, Workers, D1 SQLite, R2 object storage, and edge redirect middleware.
- [Pro Git Book (Official)](https://git-scm.com/book/en/v2) *(Free · All levels)* — Free full reference for branching, rebasing, worktrees, bisect debugging, and clean team Git workflows.
- [Learn Git Branching](https://learngitbranching.js.org) *(Free · Beginner)* — Visual sandbox that lets you practice commits, merges, cherry-picks, and interactive rebases safely.
- [PostgreSQL Tutorial](https://www.postgresqltutorial.com) *(Free · All levels)* — Practical SQL lessons covering joins, window functions, JSONB indexing, and query optimisation.
- [SQLite Official Documentation](https://www.sqlite.org/docs.html) *(Free · Intermediate)* — Clear technical documentation on WAL mode, FTS5 full-text search, and single-file relational databases.
- [Python Official Tutorial](https://docs.python.org/3/tutorial/) *(Free · Beginner)* — Clean introduction to Python 3 data structures, virtual environments, typing, and the standard library.
- [DigitalOcean Community Tutorials](https://www.digitalocean.com/community/tutorials) *(Free · All levels)* — Tested Linux server guides covering Nginx, SSH hardening, Docker, systemd services, and SSL automation.
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org) *(Free · Intermediate)* — Concise security checklists for CSP headers, authentication, CSRF protection, and API rate limiting.
- [Docker Getting Started](https://docs.docker.com/get-started/) *(Free · Beginner)* — Step-by-step containerisation tutorials covering multi-stage Dockerfiles, Compose, and reproducible builds.
- [MDN — HTTP & Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP) *(Free · All levels)* — Reference guides on 301/308 redirects, Cache-Control directives, CORS headers, and content negotiation.
- [Cloudflare Workers & Pages Templates](https://developers.cloudflare.com/pages/framework-guides/) *(Free · All levels)* — Framework deployment blueprints for Astro, Next.js, Hono, D1 databases, and edge middleware redirects.
