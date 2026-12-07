import type { ReactNode } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Github,
  Award,
  Briefcase,
  BookOpen,
  Code2,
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

// DPRHRS screenshot: drop a file named dprhrsImage.(png|jpg|jpeg|webp) into src/assets and it is used automatically
const dprhrsImage = Object.values(
  import.meta.glob<string>("../assets/dprhrsImage.{png,jpg,jpeg,webp}", { eager: true, import: "default" }),
)[0];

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

// Official Java logo (Devicon, MIT). Simple Icons no longer ships it.
function JavaLogo({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 128 128" className={className}>
      <path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z" />
      <path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z" />
      <path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z" />
      <path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z" />
      <path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z" />
    </svg>
  );
}

type Tech = { name: string; icon: SimpleIcon | "java"; color?: string };

// Brand icon rendered as inline SVG (no CDN), always paired with a text label.
// Every tile shares the same pastel background; only the icon carries brand colour.
function TechIcon({ name, icon, color }: Tech) {
  return (
    <li className="flex flex-col items-center justify-center p-3 rounded-lg border border-teal-100 bg-teal-50 hover:border-teal-600 text-center">
      {icon === "java" ? (
        <JavaLogo className="w-10 h-10 mb-2" />
      ) : (
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          className="w-10 h-10 mb-2"
          fill={color ?? `#${icon.hex}`}
        >
          <path d={icon.path} />
        </svg>
      )}
      <span className="text-sm font-medium text-gray-700">{name}</span>
    </li>
  );
}

const techIcons: Tech[] = [
  { name: "Python", icon: siPython },
  { name: "JavaScript", icon: siJavascript },
  { name: "TypeScript", icon: siTypescript },
  { name: "Java", icon: "java" },
  { name: "PHP", icon: siPhp },
  { name: "C", icon: siC, color: "#283593" },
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
      "Initiative and eagerness to learn",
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
  // Only set when a real repository link exists; the Source button is hidden otherwise
  repoUrl?: string;
};

const projects: Project[] = [
  {
    title: "DPRHRS Care Network",
    type: "Final Year Project",
    image: dprhrsImage,
    imageAlt: "Screenshot of the DPRHRS Care Network web application",
    description:
      "Digital patient referral and interoperable health records system with a rule-based Smart Referral Advisor for healthcare facilities in Kenya.",
    features: [
      "Built the back end with Django and Django REST Framework, the front end with Vue 3, and PostgreSQL, Redis and Celery, run as six services in Docker Compose.",
      "Designed a structured referral packet covering clinical context, consent, payer and coverage (SHA, insurance, self-pay), aligned with FHIR R4.",
      "Implemented JWT authentication, role-based and facility-scoped access control, browser-side end-to-end encryption and audit logging.",
      "Developed an explainable, rule-based advisor that ranks facilities with visible weights and requires a reason to override.",
      "Built seventeen report builders that hide small counts, and verified the system with automated tests.",
    ],
    repoUrl: "https://github.com/Joshcode41/DPRIHRS",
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
    repoUrl: "https://github.com/Joshcode41/UAPMS",
    tags: ["Python", "Django", "JavaScript", "HTML", "CSS", "Bootstrap"],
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
    repoUrl: "https://github.com/Joshcode41/my_Schedular_I.S_project",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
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
      "Applied agile software development (Scrum), requirements gathering, and problem-solving techniques across academic and personal projects to deliver robust and efficient software solutions.",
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
      "Built responsive, accessible web applications, then tested and debugged them to improve performance and usability.",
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
        <aside className="min-w-0 bg-teal-700 text-white safe-x [--pad-x:1.5rem] min-[900px]:[--pad-x:1.75rem] py-8 min-[900px]:py-[clamp(0.75rem,2dvh,2rem)] flex flex-col gap-6 min-[900px]:gap-[clamp(0.5rem,1.6dvh,1.5rem)] short:gap-2 short:py-2.5 min-[900px]:order-2 min-[900px]:sticky min-[900px]:top-0 min-[900px]:self-start min-[900px]:h-[100dvh] min-[900px]:overflow-y-auto no-scrollbar">
          {/* Photo, name, title */}
          <header className="text-center">
            <div className="w-[clamp(140px,45vw,200px)] min-[900px]:w-[clamp(140px,20dvh,200px)] aspect-square shrink-0 rounded-full bg-white mx-auto mb-3 overflow-hidden border-4 border-white shadow-lg">
              <img
                src={profileImage}
                alt="Photo of Joshua Owuonda"
                className="block w-full h-full object-cover object-[center_20%]"
              />
            </div>
            <h1 className="text-2xl font-bold">Joshua Owuonda</h1>
            <p className="text-teal-100">Junior Software Engineer</p>
          </header>

          {/* Contact information */}
          <section aria-labelledby="sidebar-contact">
            <h2 id="sidebar-contact" className="text-xs font-semibold uppercase tracking-wider text-teal-100 mb-2">Contact</h2>
            <ul className="text-base">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 min-h-11 min-[900px]:min-h-8 short:min-h-7 hover:text-teal-100 wrap-anywhere"
                >
                  <Mail aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span className="min-w-0">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE_LINK}`}
                  className="flex items-center gap-2 min-h-11 min-[900px]:min-h-8 short:min-h-7 hover:text-teal-100"
                >
                  <Phone aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 min-h-11 min-[900px]:min-h-8 short:min-h-7">
                <MapPin aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>Nairobi, Kenya</span>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 min-h-11 min-[900px]:min-h-8 short:min-h-7 hover:text-teal-100 wrap-anywhere"
                >
                  <Github aria-hidden="true" className="w-4 h-4 shrink-0" />
                  <span className="min-w-0">{GITHUB_DISPLAY}</span>
                </a>
              </li>
            </ul>
          </section>

          {/* Action buttons */}
          <div className="flex flex-col gap-2">
            <a
              href="mailto:joshuaowuonda41@gmail.com"
              className="inline-flex items-center justify-center gap-2 min-h-11 min-[900px]:min-h-10 short:min-h-9 px-4 rounded-md bg-white text-teal-700 font-medium hover:bg-teal-50"
            >
              <Mail aria-hidden="true" className="w-4 h-4" />
              Contact Me
            </a>
            <a
              href={cvPdf}
              download="Joshua_Owuonda_CV.pdf"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 min-h-11 min-[900px]:min-h-10 short:min-h-9 px-4 rounded-md bg-white text-teal-700 font-medium border border-teal-200 hover:bg-teal-50"
            >
              <Download aria-hidden="true" className="w-4 h-4" />
              Download CV (PDF)
            </a>
          </div>

          {/* Languages */}
          <section aria-labelledby="sidebar-languages">
            <h2 id="sidebar-languages" className="text-xs font-semibold uppercase tracking-wider text-teal-100 mb-2">Languages</h2>
            <ul className="space-y-2">
              {languages.map((language) => (
                <li key={language}>
                  <p className="text-sm mb-1">{language} (fluent)</p>
                  <div className="flex gap-1" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-full h-1.5 bg-teal-100 rounded"></div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Interests & Hobbies */}
          <section aria-labelledby="sidebar-interests">
            <h2 id="sidebar-interests" className="text-xs font-semibold uppercase tracking-wider text-teal-100 mb-2">Interests & Hobbies</h2>
            <ul className="grid grid-cols-2 gap-2">
              {interests.map((interest) => {
                const Icon = interest.icon;
                return (
                  <li key={interest.label} className="flex items-center gap-2 min-w-0 text-sm">
                    <span className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center shrink-0">
                      <Icon aria-hidden="true" className="w-4 h-4 text-white" />
                    </span>
                    <span className="min-w-0">{interest.label}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Fun Fact */}
          <div className="bg-teal-600 p-4 min-[900px]:p-3 short:p-2 rounded-lg">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-100 mb-1 text-center">Fun Fact</p>
            <p className="text-center text-sm">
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
                Junior Software Engineer with hands-on experience building full-stack web applications in Python,
                Django, Vue.js, React and PostgreSQL. I design, build and test secure, user-focused systems, from
                database design and REST APIs to responsive front ends.
              </p>
              <p>
                I built DPRHRS, a digital patient referral and health records system with a rule-based referral
                advisor, role-based access control and end-to-end encryption, and completed a software engineer
                traineeship at Masterspace Solutions, building internal applications and documenting the data model
                of an ERP system.
              </p>
              <p>
                My back-end experience covers Django, Flask and Node.js, and my front-end work uses Vue.js, React,
                HTML and CSS. I work well in teams, communicate clearly and learn quickly. I am looking for a junior
                software development role where I can deliver reliable software and keep growing.
              </p>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="mb-12">
            <SectionHeading icon={Briefcase}>Experience</SectionHeading>

            <article className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mt-6 hover:border-teal-600">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-600 rounded-lg hidden sm:flex items-center justify-center shrink-0">
                  <Briefcase aria-hidden="true" className="w-6 h-6 text-white" />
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
                    <li>
                      Documented the entity relationship diagrams (ERD) of an ERP system built with Django, covering
                      the Finance, Inventory, Manufacturing and HRM modules: tables, keys, relationships, indexes and
                      integration points with other services.
                    </li>
                    <li>
                      Reviewed Django models, serializers and API viewsets to map how invoices, payments, stock,
                      production batches, payroll and leave data connect.
                    </li>
                    <li>
                      Authored the finance audit and fix documentation: identified gaps in payment validation, stock
                      synchronisation and approval workflows, and wrote the fixes, implementation steps and test plans
                      to close them.
                    </li>
                    <li>Collaborated with cross-functional teams through Git to deliver quality software and documentation on time.</li>
                  </ul>
                  <ul className="flex flex-wrap gap-2 mt-4" aria-label="Tags">
                    {["Django", "PostgreSQL", "ERD", "REST API", "Git"].map((tag) => (
                      <li key={tag}>
                        <Badge variant="outline" className="text-teal-700 border-teal-600 whitespace-normal">
                          {tag}
                        </Badge>
                      </li>
                    ))}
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
                Expected graduation <time dateTime="2027-07">July 2027</time>
              </p>
            </article>
          </section>

          {/* Projects */}
          <section id="projects" className="mb-12">
            <SectionHeading icon={FolderGit2}>Projects</SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-6 md:gap-8 mt-6">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="min-w-0 h-full border border-gray-200 rounded-lg overflow-hidden hover:border-teal-600 flex flex-col"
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

                    {/* Source link, only when a real repository exists */}
                    {project.repoUrl && (
                      <div className="mt-auto flex justify-end pt-4 border-t border-gray-200">
                        <a
                          href={project.repoUrl}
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
                <TechIcon key={tech.name} {...tech} />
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

          {/* Blogs */}
          <section id="blogs">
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
