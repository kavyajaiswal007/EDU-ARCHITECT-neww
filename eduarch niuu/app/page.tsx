"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Skill = {
  name: string;
  level: number;
};

type TimelineItem = {
  duration: string;
  title: string;
  company?: string;
  degree?: string;
  institution?: string;
  description: string;
};

type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  image: string;
};

type BlogPost = {
  title: string;
  link: string;
  pubDate: string;
  thumbnail?: string;
  contentSnippet: string;
};

const rotatingTitles = [
  "Frontend Developer",
  "Freelancer",
  "UI/UX Designer",
  "Fullstack Developer"
];

const highlights = [
  { label: "Experience", value: "+1 years", detail: "Shipping frontend-focused products" },
  { label: "Education", value: "B.Tech in Computer Science", detail: "GH Raisoni College Of Engineering" },
  { label: "Projects", value: "Built more than 5 projects", detail: "Web, mobile, 3D, and backend work" }
];

const technicalSkills: Skill[] = [
  { name: "HTML/CSS", level: 95 },
  { name: "JavaScript", level: 90 },
  { name: "React/Next.js", level: 90 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Node.js & Express", level: 70 },
  { name: "MongoDB", level: 65 },
  { name: "Java", level: 70 }
];

const professionalSkills: Skill[] = [
  { name: "Communication", level: 90 },
  { name: "Teamwork", level: 85 },
  { name: "Problem Solving", level: 88 },
  { name: "Time Management", level: 80 },
  { name: "Adaptability", level: 85 }
];

const experience: TimelineItem[] = [
  {
    duration: "June 2023 - December 2023",
    title: "Software Intern",
    company: "Appx Build Technologies Pvt Ltd",
    description:
      "Built scalable applications frontend part using React, ReactNative and JS. Led a team of 3 in agile sprints."
  },
  {
    duration: "April 2023 - June 2023",
    title: "AI Intern",
    company: "Pantech E Learning",
    description:
      "Designed user-friendly interfaces and learned AI Technologies basic and gain practical knowledge."
  }
];

const education: TimelineItem[] = [
  {
    duration: "2020 - 2024",
    title: "Bachelor's Degree",
    institution: "GH Raisoni College Of Engineering",
    description:
      "Pursued a Bachelor's in Computer Science with core subjects in programming, algorithms, and systems."
  },
  {
    duration: "2018 - 2020",
    title: "High School Degree",
    institution: "School Of Scholars",
    description:
      "Completed higher secondary education with a focus on science and mathematics and optional CS."
  }
];

const projects: Project[] = [
  {
    title: "Smart Attendance System",
    description:
      "Geofencing and Face Recognition based attendance system with real-time validation and dashboard.",
    tech: ["React", "OpenCV", "Express", "MongoDB"],
    github: "https://github.com/harshjaiswal2001/Attendance_using_geofencing",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "3D Portfolio Website",
    description:
      "A personal portfolio with 3D animated avatar using React Three Fiber and Framer Motion.",
    tech: ["Next.js", "Tailwind", "React Three Fiber"],
    github: "https://github.com/harshjaiswal2001/Portfolio",
    live: "https://portfolio-harsh-jaiswal.vercel.app/",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Car Washing App (Frontend)",
    description:
      "A mobile-first car washing service app built using React Native, allowing users to book car washes, track orders, and make payments seamlessly.",
    tech: ["React Native", "Expo", "Tailwind (NativeWind)", "React Navigation"],
    github: "https://github.com/harshjaiswal2001/car_wash_android_application_frontend",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Immverse.AI Landing Page",
    description:
      "A responsive and modern landing page built for Immverse.AI using Next.js and Bootstrap. Designed with sleek animations, sections for features, testimonials, and a CTA to boost conversion.",
    tech: ["Next.js", "Bootstrap", "Framer Motion", "SCSS"],
    github: "https://github.com/harshjaiswal2001/Immverse.ai",
    live: "https://immverse-ai-landing-page-hj.vercel.app/",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Nexus Blog API (Backend)",
    description:
      "A powerful RESTful API for the Nexus Blog platform built using Node.js, Express, and MongoDB. It handles user authentication, blog CRUD operations, and secure content delivery.",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "Cloudinary"],
    github: "https://github.com/harshjaiswal2001/Nexus-Blog-App_Backend",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80"
  }
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harshjaiswal2001/" },
  { label: "GitHub", href: "https://github.com/harshjaiswal2001" },
  { label: "Email", href: "mailto:harshjaiswal857@gmail.com" },
  { label: "Twitter", href: "https://x.com/harsh_hj17" }
];

function SkillBar({ skill }: { skill: Skill }) {
  return (
    <div className="skill-row">
      <div className="skill-label">
        <span>{skill.name}</span>
        <span>{skill.level}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: `${skill.level}%` }} />
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {subtitle ? <p className="section-copy">{subtitle}</p> : null}
    </div>
  );
}

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [blogPage, setBlogPage] = useState(1);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 2200);
    const titleTimer = window.setInterval(() => {
      setTitleIndex((current) => (current + 1) % rotatingTitles.length);
    }, 2500);

    const savedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    setIsDark(nextDark);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(titleTimer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    let ignore = false;

    fetch("/api/medium")
      .then((response) => response.json())
      .then((data: BlogPost[]) => {
        if (!ignore) {
          setBlogs(Array.isArray(data) ? data : []);
        }
      })
      .catch(() => {
        if (!ignore) {
          setBlogs([]);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  const pagedBlogs = useMemo(() => {
    const end = blogPage * 4;
    return blogs.slice(end - 4, end);
  }, [blogPage, blogs]);

  const totalBlogPages = Math.max(1, Math.ceil(blogs.length / 4));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage("Thanks! Your message has been captured locally in this demo.");
    event.currentTarget.reset();
  }

  return (
    <>
      {!isLoaded ? (
        <div className="loader">
          <div className="loader-avatar">HJ</div>
          <p>Warming up the code ☕</p>
        </div>
      ) : null}

      <div className="page-shell" id="top">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />

        <header className="site-header">
          <a className="brand" href="#top">
            <span className="brand-mark">HJ</span>
            <span>Harsh Jaiswal</span>
          </a>

          <nav className={`nav-links ${isMenuOpen ? "is-open" : ""}`}>
            <a href="#top" onClick={() => setIsMenuOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>
              About me
            </a>
            <a href="#resume" onClick={() => setIsMenuOpen(false)}>
              Resume
            </a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>
              My Work
            </a>
            <a href="#blog" onClick={() => setIsMenuOpen(false)}>
              Blogs
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>
              Contact me
            </a>
          </nav>

          <div className="header-actions">
            <button className="icon-button" onClick={() => setIsDark((current) => !current)} aria-label="Toggle theme">
              {isDark ? "☀" : "☾"}
            </button>
            <a className="outline-button desktop-only" href="#contact">
              Contact
            </a>
            <button className="icon-button mobile-only" onClick={() => setIsMenuOpen((current) => !current)} aria-label="Toggle menu">
              {isMenuOpen ? "×" : "☰"}
            </button>
          </div>
        </header>

        <main>
          <section className="hero section">
            <div className="hero-avatar">
              <div className="avatar-ring">
                <div className="avatar-core">HJ</div>
              </div>
            </div>

            <p className="hero-intro">
              Hi! I&apos;m <span>Harsh Jaiswal</span> <span className="wave">👋</span>
            </p>
            <h1>{rotatingTitles[titleIndex]}</h1>
            <p className="hero-copy">
              🚀 I build intuitive, performant, and visually engaging digital experiences. Whether it&apos;s crafting
              beautiful interfaces, architecting robust applications, or bringing client ideas to life, I combine design
              thinking and development skills to deliver impactful solutions.
            </p>

            <div className="hero-actions">
              <a className="solid-button" href="#contact">
                Contact Me
              </a>
              <a className="outline-button" href="#resume">
                My Resume
              </a>
            </div>
          </section>

          <section className="section" id="about">
            <SectionTitle
              eyebrow="About"
              title="I build smooth, responsive, and visually striking experiences."
              subtitle="I&apos;m Harsh Jaiswal, a passionate and creative frontend developer who loves bringing ideas to life in the browser and on mobile."
            />

            <div className="about-grid">
              <article className="about-card about-story">
                <p>
                  I specialize in React, Next.js, Tailwind, React Native, and animation libraries. I value clean code,
                  thoughtful design, and performance. I&apos;m currently expanding my skills by learning backend
                  development and 3D development to master full-stack development with AI integration.
                </p>
                <p>
                  Fueled by curiosity, creativity, and a lot of coffee, I&apos;m always striving to grow and experiment
                  with new ideas. I&apos;m open to frontend or full-stack opportunities where I can contribute to
                  meaningful, innovative products and collaborate with like-minded teams.
                </p>
              </article>

              <div className="highlight-grid">
                {highlights.map((item) => (
                  <article className="highlight-card" key={item.label}>
                    <p className="highlight-label">{item.label}</p>
                    <h3>{item.value}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="resume">
            <SectionTitle eyebrow="Resume" title="Experience, education, and skill depth" />

            <div className="resume-grid">
              <div className="resume-panel">
                <h3>Experience</h3>
                {experience.map((item) => (
                  <article className="timeline-item" key={`${item.title}-${item.duration}`}>
                    <p className="timeline-duration">{item.duration}</p>
                    <h4>{item.title}</h4>
                    <p className="timeline-org">{item.company}</p>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>

              <div className="resume-panel">
                <h3>Education</h3>
                {education.map((item) => (
                  <article className="timeline-item" key={`${item.title}-${item.duration}`}>
                    <p className="timeline-duration">{item.duration}</p>
                    <h4>{item.title}</h4>
                    <p className="timeline-org">{item.institution}</p>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="skills-grid">
              <div className="skills-panel">
                <h3>Technical Skills</h3>
                {technicalSkills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} />
                ))}
              </div>

              <div className="skills-panel">
                <h3>Professional Skills</h3>
                {professionalSkills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="projects">
            <SectionTitle eyebrow="Projects" title="Selected work across web, mobile, and backend" />

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-image-wrap">
                    <img alt={project.title} className="project-image" src={project.image} />
                  </div>
                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-row">
                      {project.tech.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href={project.github} rel="noreferrer" target="_blank">
                        GitHub
                      </a>
                      {project.live ? (
                        <a href={project.live} rel="noreferrer" target="_blank">
                          Live
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="blog">
            <SectionTitle eyebrow="Blog" title="My Blog Posts" />

            <div className="blog-grid">
              {pagedBlogs.length > 0 ? (
                pagedBlogs.map((post) => (
                  <article className="blog-card" key={post.link}>
                    {post.thumbnail ? <img alt={post.title} className="blog-thumb" src={post.thumbnail} /> : null}
                    <h3>{post.title}</h3>
                    <p>{post.contentSnippet}</p>
                    <p className="blog-date">{new Date(post.pubDate).toLocaleDateString()}</p>
                    <a href={post.link} rel="noreferrer" target="_blank">
                      Read More →
                    </a>
                  </article>
                ))
              ) : (
                <p className="empty-state">Loading blogs...</p>
              )}
            </div>

            {blogs.length > 4 ? (
              <div className="pagination-row">
                {Array.from({ length: totalBlogPages }, (_, index) => (
                  <button
                    className={`page-dot ${blogPage === index + 1 ? "is-active" : ""}`}
                    key={index + 1}
                    onClick={() => setBlogPage(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="center-row">
              <a className="solid-button" href="https://medium.com/@harshjaiswal2001" rel="noreferrer" target="_blank">
                View All Blogs on Medium
              </a>
            </div>
          </section>

          <section className="section" id="contact">
            <SectionTitle
              eyebrow="Contact"
              title="Get in touch"
              subtitle="I&apos;d love to hear from you whether you have a question, a project in mind, or just want to say hi."
            />

            <div className="contact-grid">
              <form className="contact-card" onSubmit={handleSubmit}>
                <input name="name" placeholder="Your Name" required type="text" />
                <input name="email" placeholder="Your Email" required type="email" />
                <textarea name="message" placeholder="Your Message" required rows={6} />
                <button className="solid-button" type="submit">
                  Submit now
                </button>
                {statusMessage ? <p className="status-text">{statusMessage}</p> : null}
              </form>

              <aside className="social-card">
                <h3>Reach out via social</h3>
                <p>harshjaiswal857@gmail.com</p>
                <div className="social-list">
                  {socialLinks.map((item) => (
                    <a href={item.href} key={item.label} rel="noreferrer" target={item.href.startsWith("http") ? "_blank" : undefined}>
                      {item.label}
                    </a>
                  ))}
                </div>
              </aside>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div>
            <p className="brand footer-brand">Harsh Jaiswal</p>
            <p>harshjaiswal857@gmail.com</p>
          </div>
          <p>© 2025 Harsh Jaiswal. All rights reserved.</p>
          <div className="footer-links">
            <a href="https://github.com/harshjaiswal2001" rel="noreferrer" target="_blank">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/harshjaiswal2001/" rel="noreferrer" target="_blank">
              LinkedIn
            </a>
            <a href="https://x.com/harsh_hj17" rel="noreferrer" target="_blank">
              Twitter
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
