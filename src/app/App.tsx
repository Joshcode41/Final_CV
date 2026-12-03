import type { ReactNode } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Github,
  Star,
  GitFork,
  Award,
  Briefcase,
  BookOpen,
  Code2,
  Globe,
  Heart,
  Languages,
  GraduationCap,
  FolderGit2,
  Wrench,
  Trophy,
  Lightbulb,
  Database,
  GitBranch,
  MonitorCheck,
  Puzzle,
  Newspaper,
  type LucideIcon,
} from "lucide-react";
import {
  siPython,
  siJavascript,
  siTypescript,
  siOpenjdk,
  siPhp,
  siC,
  siCplusplus,
  siHtml5,
  siCss,
  siKotlin,
  siNodedotjs,
  siDjango,
  siFlask,
  siVuedotjs,
  siReact,
  siBootstrap,
  siPostgresql,
  siMysql,
  siRedis,
  siFirebase,
  siDocker,
  siGit,
  siGithub,
  type SimpleIcon,
} from "simple-icons";
import { Badge } from "./components/ui/badge";

import cvPdf from "../assets/Joshua_Owuonda_CV.pdf";
import profileImage from "../assets/profileImage.png";

// Project Images
import uapmsImage from "../assets/uapmsImage.png";

const EMAIL = "joshuaowuonda41@gmail.com";
const PHONE_DISPLAY = "+254 799 732 318";
const PHONE_LINK = "+254799732318";
const GITHUB_URL = "https://github.com/Joshcode41";
const GITHUB_DISPLAY = "github.com/Joshcode41";

// Section heading with a decorative line icon and a real text label
function SectionHeading({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="border-l-4 border-teal-600 pl-6 py-2">
      <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
        <Icon aria-hidden="true" className="w-6 h-6 text-teal-600 shrink-0" />
        {children}
      </h2>
    </div>
  );
}

// Brand icon rendered as inline SVG (no CDN), always paired with a text label
function TechIcon({ name, icon }: { name: string; icon: SimpleIcon }) {
  const color = `#${icon.hex}`;
  return (
    <li
      className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-200 bg-white hover:border-teal-600 text-center"
      style={{ backgroundColor: `${color}15` }}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        className="w-10 h-10 mb-2"
        fill={color}
      >
        <path d={icon.path} />
      </svg>
      <span className="text-sm font-medium text-gray-700">{name}</span>
    </li>
  );
}

const techIcons: { name: string; icon: SimpleIcon }[] = [
  { name: "Python", icon: siPython },
  { name: "JavaScript", icon: siJavascript },
  { name: "TypeScript", icon: siTypescript },
  { name: "Java", icon: siOpenjdk },
  { name: "PHP", icon: siPhp },
  { name: "C", icon: siC },
  { name: "C++", icon: siCplusplus },
  { name: "HTML5", icon: siHtml5 },
  { name: "CSS3", icon: siCss },
  { name: "Kotlin", icon: siKotlin },
  { name: "Node.js", icon: siNodedotjs },
  { name: "Django", icon: siDjango },
  { name: "Flask", icon: siFlask },
  { name: "Vue.js", icon: siVuedotjs },
  { name: "React", icon: siReact },
  { name: "Bootstrap", icon: siBootstrap },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "MySQL", icon: siMysql },
  { name: "Redis", icon: siRedis },
  { name: "Firebase", icon: siFirebase },
  { name: "Docker", icon: siDocker },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub },
];

const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "Java", "PHP", "SQL", "Kotlin", "C", "C++", "C#"],
  },
  {
    title: "Frameworks and libraries",
    items: [
      "Django",
      "Django REST Framework",
      "Vue.js",
      "React.js",
      "Node.js",
      "Flask",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "Redis", "Firebase", "OracleDB"],
  },
  {
    title: "Tools and platforms",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Docker",
      "Celery",
      "VS Code",
      "IntelliJ",
      "Android Studio",
      "XAMPP",
      "Draw.io",
      "StarUML",
    ],
  },
  {
    title: "Practices",
    items: [
      "REST APIs",
      "JWT authentication",
      "role-based access control",
      "object-oriented analysis and design (UML)",
      "Agile (Scrum)",
      "automated testing",
      "responsive web design",
    ],
  },
  {
    title: "Systems and networking",
    items: ["Linux", "basic networking", "system configuration", "troubleshooting"],
  },
  {
    title: "Soft Skills",
    items: [
      "Problem-solving & analytical thinking",
      "Team collaboration & communication",
      "Time management & accountability",
      "Initiative & Support to team",
    ],
  },
];

type Project = {
  title: string;
  type: string;
  image?: string;
  imageAlt?: string;
  description: string;
  features: string[];
  tags: string[];
  // Only set for projects that already had a source link on the site
  source?: { url: string; stars: number; forks: number };
};

const projects: Project[] = [
  {
    title: "DPRHRS Care Network",
    type: "Final Year Project",
    description:
      "Digital patient referral and interoperable health records system with a rule-based Smart Referral Advisor for healthcare facilities in Kenya.",
    features: [
      "Built the back end with Django and Django REST Framework, the front end with Vue 3, and PostgreSQL, Redis and Celery, run as six services in Docker Compose.",
      "Designed a structured referral packet covering clinical context, consent, payer and coverage (SHA, insurance, self-pay), aligned with FHIR R4.",
      "Implemented JWT authentication, role-based and facility-scoped access control, browser-side end-to-end encryption and audit logging.",
      "Developed an explainable, rule-based advisor that ranks facilities with visible weights and requires a reason to override.",
      "Built seventeen report builders that hide small counts, and verified the system with automated tests.",
    ],
    tags: [
      "Python",
      "Django",
      "Django REST Framework",
      "Vue.js",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Docker",
      "FHIR",
    ],
  },
  {
    title: "University Academic Performance Management System (UAPMS)",
    type: "Final Year Project",
    image: uapmsImage,
    imageAlt: "Screenshot of the UAPMS web application",
    description: "Web-based academic tracking platform.",
    features: [
      "Built a multi-user system for course enrolment, GPA calculation, attendance tracking and performance monitoring.",
      "Created a student dashboard and role-specific access for students, lecturers and administrators.",
      "Implemented the back end with Python and Django REST, with secure database-related queries, and used Git for version control.",
    ],
    tags: ["Python", "Django", "JavaScript", "HTML", "CSS", "Bootstrap"],
    source: { url: "https://github.com", stars: 0, forks: 0 },
  },
  {
    title: "Online Appointment Scheduling System",
    type: "Web Application",
    description: "Web application for booking appointments.",
    features: [
      "Built a responsive interface for online and mobile booking, availability tracking and automated confirmations.",
      "Added real-time face detection with OpenCV and user-specific dashboards for students, lecturers and administrators.",
      "Optimized performance to support 50+ concurrent users.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    source: { url: "https://github.com", stars: 0, forks: 0 },
  },
  {
    title: "Missing Children Search System",
    type: "Personal Project (in redevelopment)",
    description:
      "Web system to help search for missing children, now being redeveloped with AI enhancement.",
    features: [],
    tags: [],
  },
];

const achievements: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Trophy,
    title: "Full-Stack Software Development (Final Year Project)",
    description:
      "Designed and built DPRHRS, a referral and health records platform, covering requirements, UML design, back-end and front-end development, database design, and automated testing.",
  },
  {
    icon: Lightbulb,
    title: "Applied Core Software Engineering Principles",
    description:
      "Applied agile software development (Scrum), requirements gathering, and quantitative problem-solving techniques across academic and personal projects to deliver robust and efficient software solutions.",
  },
  {
    icon: Database,
    title: "Database Design & Integration",
    description:
      "Designed and integrated relational databases using SQL, implementing normalized schemas, CRUD operations, and optimized queries to support application functionality.",
  },
  {
    icon: GitBranch,
    title: "Version Control & Collaborative Development",
    description:
      "Utilized Git for version control and repository management, following practices such as meaningful commits, branching, and code review.",
  },
  {
    icon: MonitorCheck,
    title: "Web Application Development & Testing",
    description:
      "Developed responsive and accessible web application functionally and debugged using to improve performance validation, and usability.",
  },
];

const interests: { icon: LucideIcon; label: string }[] = [
  { icon: Code2, label: "Coding" },
  { icon: BookOpen, label: "Reading" },
  { icon: Newspaper, label: "Tech News" },
  { icon: Puzzle, label: "Problem Solving" },
];

const languages = ["English", "Kiswahili"];

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]">
        {/* Sidebar / profile card: first on mobile, right-hand sticky column on desktop */}
        <aside className="min-w-0 bg-teal-700 text-white safe-x [--pad-x:1.5rem] min-[900px]:[--pad-x:2rem] py-8 min-[900px]:order-2 min-[900px]:sticky min-[900px]:top-0 min-[900px]:self-start min-[900px]:max-h-[100dvh] min-[900px]:min-h-[100dvh] min-[900px]:overflow-y-auto">
          <header className="text-center mb-6">
            <div className="w-32 h-32 rounded-full bg-white mx-auto mb-4 overflow-hidden border-4 border-white shadow-lg">
              <img
                src={profileImage}
                alt="Photo of Joshua Owuonda"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl font-bold mb-1">Joshua Owuonda</h1>
            <p className="text-teal-100 mb-4">Junior Software Engineer</p>

            {/* Contact details */}
            <ul className="text-left text-base space-y-1 mb-4">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 min-h-11 hover:text-teal-100 wrap-anywhere"
                >
                  <Mail aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span className="min-w-0">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE_LINK}`}
                  className="flex items-center gap-2 min-h-11 hover:text-teal-100"
                >
                  <Phone aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 min-h-11">
                <MapPin aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>Nairobi, Kenya</span>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 min-h-11 hover:text-teal-100 wrap-anywhere"
                >
                  <Github aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span className="min-w-0">{GITHUB_DISPLAY}</span>
                </a>
              </li>
            </ul>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-md bg-white text-teal-700 font-medium hover:bg-teal-50"
              >
                <Mail aria-hidden="true" className="w-4 h-4" />
                Contact Me
              </a>
              <a
                href={cvPdf}
                download="Joshua_Owuonda_CV.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-md bg-white text-teal-700 font-medium border border-teal-200 hover:bg-teal-50"
              >
                <Download aria-hidden="true" className="w-4 h-4" />
                Download CV (PDF)
              </a>
            </div>
          </header>

          {/* Fun Fact */}
          <div className="bg-teal-600 p-4 rounded-lg">
            <p className="text-lg font-bold mb-2 text-center">Fun Fact:</p>
            <p className="text-center text-base">
              I treat coding like a puzzle, I don’t stop until every piece fits perfectly.
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 bg-white safe-x [--pad-x:16px] sm:[--pad-x:2rem] md:[--pad-x:3rem] py-8 md:py-12 min-[900px]:order-1">
          {/* Career Profile */}
          <section id="profile" className="mb-12">
            <SectionHeading icon={Code2}>Career Profile</SectionHeading>
            <div className="text-gray-700 space-y-3 mt-6">
              <p>
                Junior Software Engineer and final-year Business Information Technology student at Strathmore
                University, with hands-on experience building full-stack web applications in Python, Django,
                Vue.js, React and PostgreSQL.
              </p>
              <p>
                I designed and built DPRHRS, a digital patient referral and health records system with a
                rule-based referral advisor, role-based access control and end-to-end encryption, as my
                final-year project. I also completed a software engineer traineeship at Masterspace Solutions,
                where I helped build internal applications for company operations.
              </p>
              <p>
                I work well in teams, communicate clearly and learn quickly. My back-end experience covers
                Django, Flask and Node.js, and my front-end work uses Vue.js, React, HTML and CSS. I am looking
                for a junior software or web development role where I can keep growing while delivering
                reliable, user-focused software.
              </p>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="mb-12">
            <SectionHeading icon={Briefcase}>Experience</SectionHeading>

            <article className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mt-6 hover:border-teal-600">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500 rounded-lg hidden sm:flex items-center justify-center shrink-0">
                  <Award aria-hidden="true" className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <div className="min-w-0">
                      <h3 className="font-bold text-lg text-gray-900">Software Engineer Trainee</h3>
                      <p className="text-gray-600">Masterspace Solutions, Kenya</p>
                      <p className="text-gray-500">
                        <time dateTime="2026-02">February 2026</time> -{" "}
                        <time dateTime="2026-04">April 2026</time>
                      </p>
                    </div>
                    <Badge className="bg-black text-white">3 months</Badge>
                  </div>
                  <ul className="text-gray-700 space-y-2 mt-4 list-disc pl-5">
                    <li>Built internal applications to support company operations.</li>
                    <li>Developed scalable software solutions using modern programming languages and frameworks.</li>
                    <li>Collaborated with cross-functional teams to deliver quality software on time.</li>
                  </ul>
                </div>
              </div>
            </article>
          </section>

          {/* Education */}
          <section id="education" className="mb-12">
            <SectionHeading icon={GraduationCap}>Education</SectionHeading>
            <article className="border border-gray-200 rounded-lg p-4 sm:p-6 mt-6">
              <h3 className="font-bold text-lg text-gray-900">
                Bachelor of Business Information Technology (BBIT)
              </h3>
              <p className="text-gray-600">Strathmore University, Nairobi, Kenya</p>
              <p className="text-gray-500">
                <time dateTime="2023-06">June 2023</time> - <time dateTime="2027-06">June 2027</time> (expected
                graduation)
              </p>
            </article>
          </section>

          {/* Projects */}
          <section id="projects" className="mb-12">
            <SectionHeading icon={FolderGit2}>Projects</SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-6">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="min-w-0 border border-gray-200 rounded-lg overflow-hidden hover:border-teal-600 flex flex-col"
                >
                  {project.image && (
                    <div className="h-48 w-full overflow-hidden bg-gray-100">
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-4 sm:p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-xl text-gray-900 mb-1">{project.title}</h3>
                    <p className="text-teal-700 mb-4">{project.type}</p>
                    <p className="text-gray-700 mb-4">{project.description}</p>
                    {project.features.length > 0 && (
                      <ul className="text-gray-600 space-y-2 mb-6 list-disc pl-5">
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    )}

                    {/* Tags */}
                    {project.tags.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Tags:</p>
                        <ul className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <li key={tag}>
                              <Badge variant="outline" className="text-teal-700 border-teal-600 whitespace-normal">
                                {tag}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* GitHub Stats */}
                    {project.source && (
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Star aria-hidden="true" className="w-4 h-4" />
                            {project.source.stars} stars
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork aria-hidden="true" className="w-4 h-4" />
                            {project.source.forks} forks
                          </span>
                        </div>
                        <a
                          href={project.source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 min-h-11 px-4 border border-gray-300 rounded-md hover:bg-gray-50 hover:border-teal-600 text-sm"
                        >
                          SOURCE
                          <Github aria-hidden="true" className="w-4 h-4" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section id="tech-stack" className="mb-12">
            <SectionHeading icon={Wrench}>Technical Skills</SectionHeading>

            <ul className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-3 mt-6">
              {techIcons.map((tech) => (
                <TechIcon key={tech.name} name={tech.name} icon={tech.icon} />
              ))}
            </ul>

            {/* Plain-text skill lists */}
            <div className="mt-10 space-y-6">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-bold text-lg text-gray-900 mb-3">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Badge variant="secondary" className="whitespace-normal text-sm">
                          {item}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section id="achievements" className="mb-12">
            <SectionHeading icon={Award}>Achievements</SectionHeading>

            <ul className="space-y-4 mt-6">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <li key={achievement.title} className="flex gap-4 hover:bg-gray-50 p-4 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center shrink-0">
                      <Icon aria-hidden="true" className="w-5 h-5 text-teal-700" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900 mb-2">{achievement.title}</h3>
                      <p className="text-gray-700">{achievement.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Languages */}
          <section id="languages" className="mb-12">
            <SectionHeading icon={Languages}>Languages</SectionHeading>
            <ul className="space-y-4 mt-6 max-w-md">
              {languages.map((language) => (
                <li key={language}>
                  <p className="text-gray-700 mb-2">{language} (fluent)</p>
                  <div className="flex gap-1" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-full h-2 bg-teal-600 rounded"></div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Interests & Hobbies */}
          <section id="interests" className="mb-12">
            <SectionHeading icon={Heart}>Interests & Hobbies</SectionHeading>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              {interests.map((interest) => {
                const Icon = interest.icon;
                return (
                  <li key={interest.label} className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mb-2">
                      <Icon aria-hidden="true" className="w-6 h-6 text-teal-700" />
                    </div>
                    <span className="text-gray-700">{interest.label}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Blogs */}
          <section id="blogs" className="mb-12">
            <SectionHeading icon={BookOpen}>Blogs</SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <article className="min-w-0 border border-gray-200 rounded-lg p-4 sm:p-6 hover:border-teal-600">
                <h3 className="font-bold text-gray-900 mb-2">Web Browsing</h3>
                <p className="text-gray-600 mb-4">
                  What happens when you type{" "}
                  <a href="https://www.google.com" className="text-teal-700 underline wrap-anywhere">
                    https://www.google.com
                  </a>{" "}
                  in your browser
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="secondary">SOFTWARE ENGINEERING</Badge>
                  <Badge variant="secondary">WEB DEVELOPMENT</Badge>
                </div>
              </article>

              <article className="min-w-0 border border-gray-200 rounded-lg p-4 sm:p-6 hover:border-teal-600">
                <h3 className="font-bold text-gray-900 mb-2">Working With APIs</h3>
                <p className="text-gray-600 mb-4">
                  SalesforceMarketers — Simplifying Salesforce for Everyone: An E-Learning Project
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="secondary">SOFTWARE ENGINEERING</Badge>
                  <Badge variant="secondary">WEB DEVELOPMENT</Badge>
                  <Badge variant="secondary">API</Badge>
                </div>
              </article>
            </div>
          </section>

          {/* Contact */}
          <section id="contact">
            <SectionHeading icon={Mail}>Contact</SectionHeading>
            <ul className="mt-6 space-y-1 text-gray-700">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 min-h-11 hover:text-teal-700 wrap-anywhere"
                >
                  <Mail aria-hidden="true" className="w-5 h-5 text-teal-600 shrink-0" />
                  <span className="min-w-0">Email: {EMAIL}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_LINK}`} className="inline-flex items-center gap-2 min-h-11 hover:text-teal-700">
                  <Phone aria-hidden="true" className="w-5 h-5 text-teal-600 shrink-0" />
                  <span>Phone: {PHONE_DISPLAY}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 min-h-11">
                <Globe aria-hidden="true" className="w-5 h-5 text-teal-600 shrink-0" />
                <span>Location: Nairobi, Kenya</span>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-11 hover:text-teal-700 wrap-anywhere"
                >
                  <Github aria-hidden="true" className="w-5 h-5 text-teal-600 shrink-0" />
                  <span className="min-w-0">GitHub: {GITHUB_DISPLAY}</span>
                </a>
              </li>
            </ul>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto safe-x [--pad-x:2rem] text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Joshua Owuonda. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
