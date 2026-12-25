"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MoveUpRight,
  Phone,
  Sparkles,
  Globe2,
  ShoppingBag,
  PanelsTopLeft,
  SearchCheck,
  MessageCircle,
} from "lucide-react";

type Category = "WordPress" | "Wix Studio" | "Shopify" | "Next.js";
type Project = {
  n: string;
  name: string;
  category: Category;
  descriptor: string;
  url: string;
  detail: string;
  visual: string;
  label: string;
  image?: string;
};
const categories: Category[] = [
  "WordPress",
  "Wix Studio",
  "Shopify",
  "Next.js",
];
const projects: Project[] = [
  {
    n: "01",
    name: "Simply Amazing LLC",
    category: "WordPress",
    descriptor: "Home improvement · Services",
    url: "https://www.simplyamazingllc.com/",
    detail:
      "WordPress and Elementor website for a home improvement and cleaning company, with services and contact options clearly shown.",
    visual: "visual-lime",
    label: "SERVICE WEBSITE",
    image: "/projects/simply-amazing.webp",
  },
  {
    n: "02",
    name: "Worldtek Industries",
    category: "WordPress",
    descriptor: "Industrial · Corporate",
    url: "https://worldtek-ind.com/",
    detail:
      "WordPress and Elementor corporate website for an industrial company, with services and company information in a clear structure.",
    visual: "visual-blue",
    label: "CORPORATE WEBSITE",
    image: "/projects/worldtek.webp",
  },
  {
    n: "03",
    name: "Art Meets Design",
    category: "WordPress",
    descriptor: "Furniture · Lifestyle · eCommerce",
    url: "https://artmeetsdesign.nl/",
    detail:
      "WordPress and Elementor eCommerce website for furniture and home accessories, with product collections and online shopping.",
    visual: "visual-sand",
    label: "FURNITURE & LIFESTYLE",
    image: "/projects/art-meets-design.webp",
  },
  {
    n: "04",
    name: "Zeev Lighting",
    category: "WordPress",
    descriptor: "Lighting · Interior · eCommerce",
    url: "https://zeevlighting.com/",
    detail:
      "WordPress and Elementor website for a lighting brand, with product collections and custom lighting information.",
    visual: "visual-blue",
    label: "LIGHTING & INTERIOR",
    image: "/projects/zeev-lighting.webp",
  },
  {
    n: "05",
    name: "Autism Blessings",
    category: "WordPress",
    descriptor: "Healthcare · Autism Support",
    url: "https://autismblessings.com/",
    detail:
      "WordPress website built with Gutenberg and Kadence Blocks, with autism resources, guidance and support information for families and caregivers.",
    visual: "visual-purple",
    label: "HEALTHCARE PLATFORM",
    image: "/projects/autism-blessings.webp",
  },
  {
    n: "06",
    name: "Mehar Realty",
    category: "WordPress",
    descriptor: "Real Estate · Property Services",
    url: "https://meharrealty.com.au/",
    detail:
      "WordPress and Elementor real estate website with property listings, property details, appraisal services and enquiry forms.",
    visual: "visual-blue",
    label: "REAL ESTATE PLATFORM",
    image: "/projects/mehar-realty.webp",
  },
  {
    n: "07",
    name: "Bottom Creek",
    category: "Wix Studio",
    descriptor: "Hospitality · Bookings",
    url: "https://www.bottomcreek.com/",
    detail:
      "Wix Studio website for a brewery and events place, with online booking and custom Velo functionality.",
    visual: "visual-orange",
    label: "HOSPITALITY & BOOKINGS",
    image: "/projects/bottom-creek.webp",
  },
  {
    n: "08",
    name: "Clayat",
    category: "Wix Studio",
    descriptor: "Education · Memberships",
    url: "https://www.clayat.com/",
    detail:
      "Wix Studio website for a pottery school, with memberships, gift cards and workshop booking.",
    visual: "visual-pink",
    label: "CLASS & MEMBERSHIP SITE",
    image: "/projects/clayat.webp",
  },
  {
    n: "09",
    name: "Silverscape Studios",
    category: "Wix Studio",
    descriptor: "Virtual Production · AI Media",
    url: "https://www.silverscape.co.uk/",
    detail:
      "Wix Studio website for a virtual production and AI media studio in Manchester.",
    visual: "visual-violet",
    label: "CREATIVE TECHNOLOGY",
    image: "/projects/silverscape.webp",
  },
  {
    n: "10",
    name: "Hôtel des Étrangers",
    category: "Wix Studio",
    descriptor: "Hospitality · Hotel Booking",
    url: "https://www.hotel-des-etrangers.com/",
    detail:
      "Wix Studio website for a hotel and restaurant, with rooms, dining and online reservation options.",
    visual: "visual-orange",
    label: "HOSPITALITY & BOOKING",
    image: "/projects/hotel-des-etrangers.webp",
  },
  {
    n: "11",
    name: "Auvira",
    category: "Shopify",
    descriptor: "eCommerce · Home",
    url: "https://auvira.nl/",
    detail:
      "Shopify storefront design and page layouts for a boiling-water tap brand.",
    visual: "visual-sand",
    label: "ECOMMERCE STOREFRONT",
    image: "/projects/auvira.webp",
  },
  {
    n: "12",
    name: "Jovadi",
    category: "Shopify",
    descriptor: "eCommerce · Jewellery",
    url: "https://www.jovadi.com/",
    detail:
      "Shopify storefront design and page layouts for an online jewellery store.",
    visual: "visual-violet",
    label: "JEWELLERY STOREFRONT",
    image: "/projects/jovadi.webp",
  },
  {
    n: "13",
    name: "Saint Blanc",
    category: "Shopify",
    descriptor: "Fashion · Clothing · eCommerce",
    url: "https://saint-blanc.com/",
    detail:
      "Shopify fashion storefront with clothing collections and online shopping.",
    visual: "visual-sand",
    label: "FASHION STOREFRONT",
    image: "/projects/saint-blanc.webp",
  },
  {
    n: "14",
    name: "Dreamtime Veils",
    category: "Shopify",
    descriptor: "Bridal · Fashion · eCommerce",
    url: "https://dreamtimeveils.com.au/",
    detail:
      "Shopify bridal storefront with wedding veils, custom designs and bridal collections.",
    visual: "visual-pink",
    label: "BRIDAL ECOMMERCE",
    image: "/projects/dreamtime-veils.webp",
  },
  {
    n: "15",
    name: "Meta-Bridge",
    category: "Next.js",
    descriptor: "Agency · Next.js",
    url: "https://www.meta-bridge.agency/",
    detail:
      "Responsive Next.js agency website, converted from Figma into reusable React components.",
    visual: "visual-cyan",
    label: "NEXT.JS WEBSITE",
    image: "/projects/metabridge.webp",
  },
  {
    n: "16",
    name: "Sovix Labs",
    category: "Next.js",
    descriptor: "Technology · Next.js",
    url: "https://sovixlabs.com/",
    detail:
      "Responsive Next.js website built from Figma designs using reusable components.",
    visual: "visual-purple",
    label: "FRONTEND DEVELOPMENT",
    image: "/projects/sovix-labs.webp",
  },
  {
    n: "17",
    name: "Disstrikt",
    category: "Next.js",
    descriptor: "Digital Platform · Next.js",
    url: "https://www.disstrikt.uk/",
    detail: "Responsive digital platform built with Next.js.",
    visual: "visual-cyan",
    label: "NEXT.JS DEVELOPMENT",
    image: "/projects/disstrikt.webp",
  },
  {
    n: "18",
    name: "vCare Project Management",
    category: "Next.js",
    descriptor: "Education · Project Management",
    url: "https://www.vcareprojectmanagement.com/",
    detail:
      "Next.js website for project management certification programmes, training and education services.",
    visual: "visual-purple",
    label: "EDUCATION PLATFORM",
    image: "/projects/vcare.webp",
  },
];

const services = [
  {
    n: "01",
    title: "WordPress Development",
    text: "Custom websites, Elementor builds, theme work and practical integrations.",
    tags: "WORDPRESS · ELEMENTOR · PHP",
    icon: Layers3,
  },
  {
    n: "02",
    title: "Wix & Wix Studio",
    text: "Wix and Wix Studio websites with CMS setups, bookings and Velo functionality.",
    tags: "WIX STUDIO · VELO · BOOKINGS",
    icon: Sparkles,
  },
  {
    n: "03",
    title: "Shopify Development",
    text: "Storefront design, theme customisation, product and collection pages, and responsive store layouts.",
    tags: "SHOPIFY · LIQUID · ECOMMERCE",
    icon: ShoppingBag,
  },
  {
    n: "04",
    title: "Frontend Development",
    text: "Responsive pages and reusable components with React.js, Next.js and Tailwind CSS.",
    tags: "REACT · NEXT.JS · TAILWIND",
    icon: Code2,
  },
  {
    n: "05",
    title: "Figma to Website",
    text: "Figma designs converted into responsive WordPress, Wix Studio, Shopify or Next.js websites.",
    tags: "FIGMA · RESPONSIVE · HTML / CSS",
    icon: MoveUpRight,
  },
  {
    n: "06",
    title: "Website Care & Optimisation",
    text: "Responsive fixes, website updates, performance improvements and ongoing support.",
    tags: "PERFORMANCE · SUPPORT · Basic SEO",
    icon: Check,
  },
];
const tech = [
  "WordPress",
  "Elementor Pro",
  "Wix Studio",
  "Shopify",
  "React.js",
  "Next.js",
  "JavaScript",
  "Figma",
  "Tailwind CSS",
  "PHP",
  "Liquid",
  "WooCommerce",
];

function ProjectPlaceholder({ project }: { project: Project }) {
  return (
    <div
      className={`project-visual ${project.visual}`}
      aria-label={`${project.name} project preview`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} website screenshot`}
          fill
          sizes="(max-width: 700px) 90vw, 45vw"
          className="project-screenshot"
        />
      ) : (
        <>
          <div className="mock-browser">
            <div className="mock-browser-bar">
              <i />
              <i />
              <i />
              <span>YOUR PROJECT IMAGE</span>
              <b>↗</b>
            </div>
            <div className="mock-content">
              <div className="mock-copy">
                <span className="mock-kicker">{project.label}</span>
                <strong>
                  {project.name.split(" ")[0]}
                  <br />
                  <em>
                    {project.name.split(" ").slice(1).join(" ") || "Digital"}
                  </em>
                </strong>
                <small>Responsive websites, made to work.</small>
                <i className="mock-button" />
              </div>
              <div className="mock-art">
                <span className="mock-shape shape-one" />
                <span className="mock-shape shape-two" />
                <span className="mock-shape shape-three" />
              </div>
            </div>
          </div>
          <span className="placeholder-note">
            PLACEHOLDER · ADD YOUR SCREENSHOT IN PROJECTS FOLDER
          </span>
        </>
      )}
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("WordPress");
  const visibleProjects = useMemo(
    () => projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    const textTargets = document.querySelectorAll<HTMLElement>(
      ".about-copy h2, .section-head h2, .experience-layout h2, .toolkit-heading h2, .contact-inner h2",
    );
    const fadeTargets = document.querySelectorAll<HTMLElement>(
      ".about-copy > p, .section-head > p, .experience-intro, .toolkit-heading > p, .contact-inner > p, .eyebrow, .signature-row, .work-foot, .timeline-date",
    );
    const cardTargets = document.querySelectorAll<HTMLElement>(
      ".about-visual, .stats-row > div, .service-card, .project-card, .process-line article, .timeline article, .tech-cloud span",
    );

    textTargets.forEach((element) => element.classList.add("reveal-text"));
    fadeTargets.forEach((element) => element.classList.add("reveal-up"));
    cardTargets.forEach((element, index) => {
      element.classList.add("reveal-card");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 85}ms`);
    });

    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".reveal-text, .reveal-up, .reveal-card",
    );
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const page = document.querySelector(".portfolio-page");
    const revealIfInView = () => {
      revealTargets.forEach((element) => {
        if (element.classList.contains("is-visible")) return;
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          element.classList.add("is-visible");
        }
      });
    };

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: "0px 0px 100px 0px" },
      );

      revealTargets.forEach((element) => {
        if (!element.classList.contains("is-visible"))
          observer?.observe(element);
      });
    }

    // Keep a scroll-position fallback so headings still reveal if the observer
    // misses an element or is unavailable in the browser.
    page?.classList.add("reveal-enabled");
    revealIfInView();
    window.addEventListener("scroll", revealIfInView, { passive: true });
    window.addEventListener("resize", revealIfInView);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", revealIfInView);
      window.removeEventListener("resize", revealIfInView);
      page?.classList.remove("reveal-enabled");
    };
  }, [activeCategory]);

  return (
    <main
      className="portfolio-page"
      onMouseMove={(event) => {
        event.currentTarget.style.setProperty(
          "--mouse-x",
          `${event.clientX}px`,
        );
        event.currentTarget.style.setProperty(
          "--mouse-y",
          `${event.clientY}px`,
        );
      }}
      onMouseEnter={(event) =>
        event.currentTarget.classList.add("pointer-active")
      }
      onMouseLeave={(event) =>
        event.currentTarget.classList.remove("pointer-active")
      }
    >
      <header className="nav-wrap">
        <nav className="nav shell" aria-label="Main navigation">
          <Link href="#home" className="brand">
            sudheer<span>.</span>
          </Link>
          <div className="nav-links">
            <Link href="#about">About</Link>
            <Link href="#services">Services</Link>
            <Link href="#work">Work</Link>
            <Link href="#experience">Experience</Link>
            <Link href="#contact">Contact</Link>
          </div>
          <div className="nav-right">
            <span className="availability">
              <i /> OPEN TO OPPORTUNITIES
            </span>
            <a className="nav-cta" href="#contact">
              Let's talk <ArrowUpRight size={15} />
            </a>
          </div>
          <a
            className="mobile-menu"
            href="#contact"
            aria-label="Jump to contact"
          >
            <Menu size={21} />
          </a>
        </nav>
      </header>

      <section className="hero shell" id="home">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <i /> WEB DEVELOPER <b>·</b> MOHALI, INDIA
          </div>
          <h1 className="hero-title">
            <span className="hero-line">I build</span>
            <span className="hero-line">
              digital <em>things</em>
            </span>
            <span className="hero-line">
              that work<span className="lime-dot">.</span>
            </span>
          </h1>
          <p className="hero-intro">
            I am Sudheer, a web developer with 9+ years of experience and 100+
            website projects. I build and redesign responsive websites and
            online stores with WordPress, Wix Studio, Shopify and Next.js.
          </p>
          <div className="hero-actions">
            <a className="button button-lime" href="#work">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a
              className="button button-ghost"
              href="/Sudheer-Kumar-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View resume <ArrowDown size={15} />
            </a>
          </div>
          <div className="hero-proof">
            <span>MAIN PLATFORMS</span>
            <b>WordPress</b>
            <b>Wix Studio</b>
            <b>Shopify</b>
            <b>Next.js</b>
          </div>
        </div>
        <div
          className="hero-visual"
          aria-label="Animated technology and development graphic"
        >
          <div className="hero-glow" />
          <div className="hero-orbit orbit-one">
            <span className="orbit-node node-one">
              <Code2 size={19} />
            </span>
            <span className="orbit-node node-two">
              <Braces size={19} />
            </span>
            <span className="orbit-node node-three">
              <Globe2 size={19} />
            </span>
          </div>
          <div className="hero-orbit orbit-two" />
          <div className="hero-core">
            <div className="core-cross">✳</div>
            <div className="core-word">
              BUILD
              <br />
              <span>BETTER.</span>
            </div>
            <div className="core-caption">IDEAS INTO INTERFACES</div>
          </div>
          <div className="orbit-label label-wordpress">
            <span /> WORDPRESS
          </div>
          <div className="orbit-label label-wix">
            <span /> WIX STUDIO
          </div>
          <div className="orbit-label label-react">
            <span /> REACT / NEXT
          </div>
          <div className="orbit-label label-shopify">
            <ShoppingBag size={13} /> SHOPIFY
          </div>
          <div className="orbit-label label-figma">
            <PanelsTopLeft size={13} /> FIGMA
          </div>
          <div className="orbit-label label-seo">
            <SearchCheck size={13} /> Basic SEO
          </div>
          <div className="hero-side-note">
            DESIGN TO DEVELOPMENT
            <br />
            FROM CONCEPT TO LAUNCH
          </div>
          <div className="hero-index">S / 01</div>
        </div>
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </section>

      <div className="ticker" aria-label="Areas of work">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div className="ticker-set" key={i}>
              <span>WordPress Development</span>
              <b>✳</b>
              <span>Wix Studio</span>
              <b>✳</b>
              <span>eCommerce</span>
              <b>✳</b>
              <span>Frontend Development</span>
              <b>✳</b>
              <span>Shopify</span>
              <b>✳</b>
              <span>Figma to Website</span>
              <b>✳</b>
            </div>
          ))}
        </div>
      </div>

      <section className="about section shell" id="about">
        <div className="about-visual">
          <div className="about-photo-frame">
            <Image
              src="/sudheer-about.webp"
              alt="Sudheer Kumar, web developer"
              fill
              priority
              sizes="(max-width: 700px) 90vw, 42vw"
              className="about-photo"
            />
            <div className="photo-shade" />
            <div className="photo-index">PROFILE / 01</div>
            <div className="photo-caption">
              <span>THE PERSON</span>
              <strong>
                BEHIND
                <br />
                THE BUILD.
              </strong>
            </div>
          </div>
          <div className="about-stamp">
            <span>BUILD</span>
            <strong>
              WITH
              <br />
              PURPOSE
            </strong>
            <span>✳ &nbsp; SINCE 2017</span>
          </div>
          <div className="about-caption">
            A LITTLE ABOUT THE PERSON BEHIND THE PIXELS
          </div>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <i /> A LITTLE INTRODUCTION
          </div>
          <h2>
            Good websites start with <em>good thinking.</em>
          </h2>
          <p>
            I started web development in 2017. Since then, my work has grown
            from building single pages to complete websites, online stores,
            redesigns and ongoing website support.
          </p>
          <p>
            I have worked with businesses in real estate, hospitality,
            healthcare, education, eCommerce and local services. On every
            project, I focus on a clear layout, responsive design and making the
            website easy for the client to update after handover.
          </p>
          <p>
            My approach is straightforward: understand the goal, keep the
            experience clear, and build it right.
          </p>
          <div className="signature-row">
            <div className="signature-avatar">S.</div>
            <div>
              <strong>Sudheer Kumar</strong>
              <small>Web Developer · 2017 — Present</small>
            </div>
            <span className="signature-mark">s.</span>
          </div>
        </div>
        <div className="stats-row">
          <div>
            <strong>
              09<span>+</span>
            </strong>
            <small>YEARS OF EXPERIENCE</small>
          </div>
          <div>
            <strong>
              100<span>+</span>
            </strong>
            <small>PROJECTS WORKED ON</small>
          </div>
          <div>
            <strong>04</strong>
            <small>CORE PLATFORMS</small>
          </div>
          <div>
            <strong>2017</strong>
            <small>WORKING SINCE</small>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> WHAT I CAN HELP WITH
              </div>
              <h2>
                From first pixel
                <br />
                to <em>final publish.</em>
              </h2>
            </div>
            <p>
              Different projects need different tools. I build each website in a
              clear and responsive way, so it is easy to use and update.
            </p>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <article className="service-card" key={s.n}>
                <div className="service-top">
                  <span>{s.n}</span>
                  <span className="service-icon">
                    <s.icon size={19} />
                  </span>
                  <ArrowUpRight className="service-arrow" size={18} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="service-tags">{s.tags}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work section shell" id="work">
        <div className="section-head work-head">
          <div>
            <div className="eyebrow">
              <i /> SELECTED PROJECTS
            </div>
            <h2>
              Selected work<span>.</span>
            </h2>
          </div>
          <p>
            Selected websites and online stores I have worked on, across
            WordPress, Wix Studio, Shopify and Next.js.
          </p>
        </div>
        <div
          className="project-filter"
          role="tablist"
          aria-label="Filter projects by platform"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-tab ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
              <span>
                {projects
                  .filter((project) => project.category === category)
                  .length.toString()
                  .padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
        <div className="project-grid" key={activeCategory}>
          {visibleProjects.map((p) => (
            <a
              className="project-card"
              href={p.url}
              target="_blank"
              rel="noreferrer"
              key={p.n}
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const visual =
                  event.currentTarget.querySelector<HTMLElement>(
                    ".project-visual",
                  );
                visual?.style.setProperty(
                  "--card-x",
                  `${event.clientX - rect.left}px`,
                );
                visual?.style.setProperty(
                  "--card-y",
                  `${event.clientY - rect.top}px`,
                );
              }}
            >
              <ProjectPlaceholder project={p} />
              <div className="project-meta">
                <div>
                  <span className="project-type">{p.descriptor}</span>
                  <h3>{p.name}</h3>
                  <p>{p.detail}</p>
                </div>
                <span className="project-link">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="work-foot">
          <span>SELECT A CATEGORY TO EXPLORE THE WORK.</span>
          <a href="#contact">
            Have a project in mind? <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <section className="process section">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i /> HOW I APPROACH A PROJECT
              </div>
              <h2>
                Clear thinking.
                <br />
                <em>Good execution.</em>
              </h2>
            </div>
            <p>
              A simple process keeps the work focused, communication clear and
              the final result on track.
            </p>
          </div>
          <div className="process-line">
            <article>
              <span>01</span>
              <small>STEP ONE</small>
              <h3>Understand</h3>
              <p>
                Goals, audience, requirements and what success should look like.
              </p>
            </article>
            <article>
              <span>02</span>
              <small>STEP TWO</small>
              <h3>Plan & shape</h3>
              <p>Structure, content and the right platform for the job.</p>
            </article>
            <article>
              <span>03</span>
              <small>STEP THREE</small>
              <h3>Build</h3>
              <p>
                Responsive development, integrations and careful refinement.
              </p>
            </article>
            <article>
              <span>04</span>
              <small>STEP FOUR</small>
              <h3>Launch</h3>
              <p>Testing, handover and a website ready for real people.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="shell experience-layout">
          <div>
            <div className="eyebrow">
              <i /> THE JOURNEY SO FAR
            </div>
            <h2>
              Experience built
              <br />
              one project at a <em>time.</em>
            </h2>
            <p className="experience-intro">
              Since 2017, I have worked on websites and online stores for
              businesses in different industries.
            </p>
            <a
              className="text-link"
              href="/Sudheer-Kumar-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              See my resume <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="timeline">
            <article>
              <span className="timeline-date">SEP 2018 — DEC 2026</span>
              <div>
                <h3>Auspicious Soft Pvt Ltd</h3>
                <strong>Web Developer</strong>
                <p>
                  Building and maintaining responsive websites and eCommerce
                  stores, translating Figma designs, developing custom
                  functionality and coordinating project delivery.
                </p>
              </div>
              <span className="timeline-dot" />
            </article>
            <article>
              <span className="timeline-date">MAR 2017 — AUG 2018</span>
              <div>
                <h3>3G Info Management</h3>
                <strong>Web Designer / Junior Frontend Developer</strong>
                <p>
                  Built responsive website pages, translated UI designs into web
                  layouts and resolved frontend and cross-device issues.
                </p>
              </div>
              <span className="timeline-dot" />
            </article>
          </div>
        </div>
      </section>

      <section className="toolkit section shell">
        <div className="toolkit-heading">
          <div className="eyebrow">
            <i /> TOOLS OF THE TRADE
          </div>
          <h2>
            Good work. <em>Right tools.</em>
          </h2>
          <p>I use the right platform and tools for each project.</p>
        </div>
        <div className="tech-cloud">
          {tech.map((t, i) => (
            <span
              key={t}
              className={i === 0 || i === 2 || i === 3 ? "tech-highlight" : ""}
            >
              {t}
              <sup>{String(i + 1).padStart(2, "0")}</sup>
            </span>
          ))}
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="shell contact-inner">
          <div className="eyebrow">
            <i /> HAVE SOMETHING IN MIND?
          </div>
          <h2>
            Let's build
            <br />
            your next <em>website.</em>
          </h2>
          <p>
            Have a project to discuss, a role to talk about, or simply want to
            connect? My inbox is open.
          </p>
          <a
            className="button button-lime contact-button"
            href="mailto:sudheerices1993@gmail.com"
          >
            Start a conversation <ArrowUpRight size={17} />
          </a>
          <div className="contact-details">
            <a href="mailto:sudheerices1993@gmail.com">
              <Mail size={17} /> sudheerices1993@gmail.com
            </a>
            <a href="tel:+919736283152">
              <Phone size={17} /> +91 9736283152
            </a>
            <a
              href="https://wa.me/919736283152?text=Hi%20Sudheer%2C%20I%20saw%20your%20portfolio%20and%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> WhatsApp
            </a> 
            <span>
              <MapPin size={17} /> Mohali, India
            </span>
            <a
              href="https://www.linkedin.com/in/sudheer-web"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href="/Sudheer-Kumar-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~0129e39fbd7923bfd2?mp_source=share"
              target="_blank"
              rel="noreferrer"
            >
              Upwork profile <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
      <footer className="footer shell">
        <Link href="#home" className="brand">
          sudheer<span>.</span>
        </Link>
        <span>DESIGNED & BUILT WITH CARE · {new Date().getFullYear()}</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
