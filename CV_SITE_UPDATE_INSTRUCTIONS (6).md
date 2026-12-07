# CV website update: instructions for Claude Code

Owner: Joshua Were Owuonda. This is a personal CV / portfolio website. Make the changes below in this project folder.

## Step 0: Inspect before changing anything

1. Read `package.json`, the folder structure, and the main page/component files. Work out the framework and styling approach (for example React or Vue, Tailwind, plain CSS) and follow it. Do not switch stacks.
2. Find where these live and note them: the animation code, the icons, the CV PDF (usually in `public/` or `static/`), the "Download CV" link, and the content data (a data file or hard-coded in components).
3. Run the project once (`npm install` then `npm run dev`) and confirm it builds before and after your changes.
4. Make small, separate commits per task below, so changes are easy to review.

## Task 1: Make the site fully static (remove all scroll animations)

The site currently animates sections as the user scrolls (jump in, jump out, fade, slide). Remove it.

- Delete scroll-triggered and entrance animations: IntersectionObserver reveal logic, AOS, framer-motion, GSAP, `animate-*` classes, `@keyframes`, `transition` on layout/transform, parallax, typing effects, and scroll listeners that change opacity or position.
- Remove unused animation libraries from `package.json` and imports.
- All content must be visible immediately on load, with no hidden `opacity: 0` or `translate` starting states.
- Keep only simple, non-moving states: a colour change on hover/focus for links and buttons is fine. No movement.
- Add this safety net to the global CSS as well:
  ```css
  *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  html { scroll-behavior: auto; }
  ```
- Acceptance check: scroll the whole page; nothing moves, fades or jumps. No console errors.

## Task 2: Content changes

### Remove
- **M-Pesa Gateway** project (card, data entry, image). Delete the unused screenshot too.
- **ALX - Software Engineering** from Education (Joshua did not attend it). Search the whole codebase, including metadata, JSON-LD, README and the PDF, for "ALX" and remove every mention.

### Add
- The **DPRHRS Care Network** project (final-year project), placed first in Projects. Use the copy in the "Content" section below.
- Replace the Online Appointment Scheduling duplicate bullet: the site currently repeats "Built a responsive frontend for both online and mobile access" twice. Keep it once.

### Fix inconsistencies
- UAPMS: the old PDF listed React, Node.js, PostgreSQL, Chart.js, PHP, but the website lists Python, Django, JavaScript, HTML, CSS, Bootstrap. Use the website version (below), and keep website and PDF identical.
- The project card for Online Appointment shows a very small, unreadable screenshot. Use a readable image or remove the image.

## Task 3: Real icons

Replace the current icons (they are emoji-style and mismatched) with real, consistent vector icons.

- Tech stack tiles: use the official brand icons from `react-icons` (`si` Simple Icons set, for example `SiPython`, `SiJavascript`, `SiTypescript`, `SiDjango`, `SiFlask`, `SiPostgresql`, `SiMysql`, `SiRedis`, `SiDocker`, `SiGit`, `SiGithub`, `SiVuedotjs`, `SiReact`, `SiNodedotjs`, `SiBootstrap`, `SiHtml5`, `SiCss3`, `SiKotlin`, `SiPhp`, `SiCplusplus`, `SiFirebase`) or Devicon (`devicon` CSS/SVG). For Vue and other frameworks, use the same set so all icons look alike. If the project is not React, use the equivalent SVG packages (for example `simple-icons` or `@iconify/vue`).
- Section headings and contact info: use one line-icon set (for example Lucide: `Briefcase`, `GraduationCap`, `Mail`, `Phone`, `MapPin`, `Github`, `Download`, `Languages`, `Code2`, `Award`).
- Achievements: replace emoji with Lucide icons.
- Every icon gets `aria-hidden="true"` when decorative, and a text label next to it. Icons must never be the only way to read information.
- Use inline SVG (no icon fonts loaded from CDNs), so the site stays fast and works offline.

## Task 4: Responsive, fits any screen

- Add `<meta name="viewport" content="width=device-width, initial-scale=1">` if missing.
- Use a mobile-first layout: below 900 px the two-column layout (main content plus teal sidebar) becomes a single column, with the profile card (photo, name, title, contact, Download CV) first, then the sections.
- No horizontal scrolling at any width from 320 px to 1920 px. Fix anything wider than the screen (tables, tech tiles, tags, long emails). Use `overflow-wrap: anywhere` on long text such as email and URLs.
- Replace fixed pixel widths with `max-width`, `%`, `rem`, `clamp()`, CSS grid with `auto-fit` / `minmax()`.
- Tech icon grid: `grid-template-columns: repeat(auto-fill, minmax(88px, 1fr))`.
- Project cards: one column on phones, two on tablets and desktop.
- Tap targets at least 44 px high. Body text at least 16 px on mobile.
- Use `100dvh` rather than `100vh` anywhere full height is needed.
- Make the sidebar non-sticky on mobile; on desktop it can stay sticky, but must not cover content or be taller than the screen (let it scroll internally if needed).
- Respect safe areas on phones: `padding-left: max(16px, env(safe-area-inset-left))` and the same for right.
- Test at 360, 390, 768, 1024, 1440 and 1920 px widths (browser dev tools). Take a screenshot of each and check that nothing is cut off, overlaps or scrolls sideways.

## Task 5: ATS-friendly structure (and be honest about the score)

No tool can promise a specific ATS score such as 95 percent, because every employer's system scores differently. What can be controlled is how readable the CV is to a parser. Do these:

**Website (for search engines and recruiters)**
- One `<h1>` (Joshua Were Owuonda), then `<h2>` per section in this order: Career Profile, Experience, Education, Projects, Technical Skills, Achievements, Languages, Contact.
- Use semantic elements: `<header>`, `<main>`, `<section>`, `<aside>`, `<ul>/<li>` for bullets, `<time>` for dates.
- Real text only, not text inside images. Skills as plain text lists (icons are extra, not instead of text).
- Add `<title>`: "Joshua Owuonda - Junior Software Engineer | Nairobi, Kenya", a meta description, and JSON-LD `Person` schema (name, jobTitle "Junior Software Engineer", email, telephone, address Nairobi, `alumniOf` Strathmore University, `sameAs` GitHub).
- "Download CV" is a normal link to the PDF with the text "Download CV (PDF)".

**PDF (see Task 6)**
- Real selectable text, standard headings, standard fonts, no images of text, no text boxes, no headers/footers holding contact details.
- Dates in one format (Month Year - Month Year).
- Keywords from real experience, matched to the role being applied for (see the keyword list at the end).

## Task 6: Replace the PDF CV

The file `Joshua_Owuonda_CV.pdf` (delivered with this document) replaces the old PDF. It follows the layout of the reference CV (bordered personal-information table, work-history table, projects table, referees, certification).

- Copy it into the project's public folder (for example `public/Joshua_Owuonda_CV.pdf`), replacing the old file, and keep the filename the "Download CV" link points to, or update the link.
- Add `download` and `target="_blank" rel="noopener"` on the link.
- If the PDF needs to be regenerated later, the source is `cv.html` (print to A4 PDF with Chromium: `page.pdf({ format: 'A4' })`).

## Content (use exactly this copy; do not invent anything else)

### Header
- Name: Joshua Owuonda
- Title: **Junior Software Engineer**
- Contact: joshuaowuonda41@gmail.com | +254 799 732 318 | Nairobi, Kenya | github.com/Joshcode41

### Career Profile
Do not describe Joshua as a student anywhere in the Career Profile, Experience or header. Write as a working junior software developer who is also a soon-to-be graduate. The degree appears only under Education.

Junior Software Engineer with hands-on experience building full-stack web applications in Python, Django, Vue.js, React and PostgreSQL. I design, build and test secure, user-focused systems, from database design and REST APIs to responsive front ends.

I built DPRHRS, a digital patient referral and health records system with a rule-based referral advisor, role-based access control and end-to-end encryption, and completed a software engineer traineeship at Masterspace Solutions, building internal applications and documenting the data model of an ERP system.

My back-end experience covers Django, Flask and Node.js, and my front-end work uses Vue.js, React, HTML and CSS. I work well in teams, communicate clearly and learn quickly. I am looking for a junior software development role where I can deliver reliable software and keep growing.

### Experience
**Software Engineer Trainee**, Masterspace Solutions, Kenya. February 2026 - April 2026 (3 months)
- Built internal applications to support company operations.
- Documented the entity relationship diagrams (ERD) of an ERP system built with Django, covering the Finance, Inventory, Manufacturing and HRM modules: tables, keys, relationships, indexes and integration points with other services.
- Reviewed Django models, serializers and API viewsets to map how invoices, payments, stock, production batches, payroll and leave data connect.
- Authored the finance audit and fix documentation: identified gaps in payment validation, stock synchronisation and approval workflows, and wrote the fixes, implementation steps and test plans to close them.
- Collaborated with cross-functional teams through Git to deliver quality software and documentation on time.
- Tags to show on the card: Django, PostgreSQL, ERD, REST API, Git

### Education
**Bachelor of Business Information Technology (BBIT)**, Strathmore University, Nairobi, Kenya. Expected graduation July 2027
(Do **not** include ALX.)

### Projects (in this order)

1. **DPRHRS Care Network** (Final Year Project). Digital patient referral and interoperable health records system with a rule-based Smart Referral Advisor for healthcare facilities in Kenya.
   - Built the back end with Django and Django REST Framework, the front end with Vue 3, and PostgreSQL, Redis and Celery, run as six services in Docker Compose.
   - Designed a structured referral packet covering clinical context, consent, payer and coverage (SHA, insurance, self-pay), aligned with FHIR R4.
   - Implemented JWT authentication, role-based and facility-scoped access control, browser-side end-to-end encryption and audit logging.
   - Developed an explainable, rule-based advisor that ranks facilities with visible weights and requires a reason to override.
   - Built seventeen report builders that hide small counts, and verified the system with automated tests.
   - Tags: Python, Django, Django REST Framework, Vue.js, PostgreSQL, Redis, Celery, Docker, FHIR
   - Source link: add the GitHub repository link only if the repo is public. Otherwise show no source button.

2. **University Academic Performance Management System (UAPMS)** (Final Year Project). Web-based academic tracking platform.
   - Built a multi-user system for course enrolment, GPA calculation, attendance tracking and performance monitoring.
   - Created a student dashboard and role-specific access for students, lecturers and administrators.
   - Implemented the back end with Python and Django REST, with secure database-related queries, and used Git for version control.
   - Tags: Python, Django, JavaScript, HTML, CSS, Bootstrap

3. **Online Appointment Scheduling System**. Web application for booking appointments.
   - Built a responsive interface for online and mobile booking, availability tracking and automated confirmations.
   - Added real-time face detection with OpenCV and user-specific dashboards for students, lecturers and administrators.
   - Optimized performance to support 50+ concurrent users.
   - Tags: HTML, CSS, JavaScript, Bootstrap


### Technical Skills (plain-text lists, with icons beside the main ones)
- **Languages:** Python, JavaScript, TypeScript, Java, PHP, SQL, Kotlin, C, C++, C#
- **Frameworks and libraries:** Django, Django REST Framework, Vue.js, React.js, Node.js, Flask, Bootstrap, HTML5, CSS3
- **Databases:** PostgreSQL, MySQL, Redis, Firebase, OracleDB
- **Tools and platforms:** Git, GitHub, GitLab, Docker, Celery, VS Code, IntelliJ, Android Studio, XAMPP, Draw.io, StarUML
- **Practices:** REST APIs, JWT authentication, role-based access control, object-oriented analysis and design (UML), Agile (Scrum), automated testing, responsive web design
- **Systems and networking:** Linux, basic networking, system configuration, troubleshooting

### Achievements
Keep the existing five achievements, but reword the first one:
- **Full-Stack Software Development (Final Year Project):** Designed and built DPRHRS, a referral and health records platform, covering requirements, UML design, back-end and front-end development, database design, and automated testing.
- Keep: Applied Core Software Engineering Principles; Database Design and Integration; Version Control and Collaborative Development; Web Application Development and Testing (existing text is fine).

### Languages
English (fluent), Kiswahili (fluent)

### Interests
Coding, Reading, Tech News, Problem Solving

### Blogs
Keep the two existing blog cards unchanged.

### Fun fact
Keep as is.

## Never include
- ALX, M-Pesa Gateway, Missing Children Search System (Joshua did not do these). Search the whole codebase, README, metadata and PDF for them.
- The words "student", "undergraduate", "intern seeking" or "year of study" in the Career Profile, header or Experience.

## Rules for Claude Code
- Do not invent employers, dates, numbers, certifications or links. If something is missing, leave it out and tell the user.
- Keep the teal colour scheme and the layout style the user already has. Only change what is listed above.
- After finishing, run the production build, fix any warnings, and list every file changed.
- Report back: what changed, how you tested widths, and anything the user must fill in (portfolio URL, DPRHRS repo link).

## Keywords to keep in the PDF and site copy (all true to Joshua's work)
Junior Software Engineer, full-stack, Python, Django, Django REST Framework, JavaScript, TypeScript, Vue.js, React, Node.js, Flask, PostgreSQL, MySQL, Redis, Docker, Git, GitHub, REST API, JWT, role-based access control, Agile, Scrum, automated testing, UML, object-oriented design, responsive web design, FHIR, health information systems.

### References (add to the site only if it has a references section; otherwise leave them on the PDF)
- Mr. Kelvin Kibunja, Lecturer, School of Computing and Engineering Sciences, Strathmore University, kkibunja@strathmore.edu
- Eng. Titus Owuor, Lead Software Engineer, Masterspace Solutions, +254 743 793 901, titusowuor30@gmail.com

### Project source links (Source / GitHub button on each project card)
- DPRHRS Care Network: https://github.com/Joshcode41/DPRIHRS
- UAPMS: https://github.com/Joshcode41/UAPMS (use this exact URL, without the trailing ".git")
- Online Appointment Scheduling System: https://github.com/Joshcode41/my_Schedular_I.S_project
Open each link in a new tab with rel="noopener noreferrer". Keep the card layout as is; only add or fix the Source button.
