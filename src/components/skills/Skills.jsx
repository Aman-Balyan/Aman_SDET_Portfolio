import { useState, useEffect, useRef } from "react";
import "./Skills.css";

// ── CATEGORIES ────────────────────────────────────────────
const CATEGORIES = ["All", "Testing & QA", "Backend & DB", "Cloud & CI/CD", "Frontend", "Tools", "AI"];

const SKILLS = [
  // Testing & QA (Lead SDET Stack)
  { name: "Selenium WebDriver", color: "#43b02a", cat: "Testing & QA"  },
  { name: "TestNG",             color: "#ea5c2b", cat: "Testing & QA"  },
  { name: "JUnit",              color: "#25a162", cat: "Testing & QA"  },
  { name: "REST Assured",       color: "#6db33f", cat: "Testing & QA"  },
  { name: "Postman",            color: "#ff6c37", cat: "Testing & QA"  },
  { name: "Appium",             color: "#662d91", cat: "Testing & QA"  },
  { name: "Page Object Model",  color: "#22d3ee", cat: "Testing & QA"  },
  { name: "API & SQL Validation", color: "#38bdf8", cat: "Testing & QA"  },
  { name: "E2E & Regression",   color: "#a855f7", cat: "Testing & QA"  },
  { name: "UAT & STLC",         color: "#f472b6", cat: "Testing & QA"  },

  // Backend & DB (White-Box & Engineering Core)
  { name: "Java",               color: "#f89820", cat: "Backend & DB"  },
  { name: "Python",             color: "#3776ab", cat: "Backend & DB"  },
  { name: "SQL",                color: "#336791", cat: "Backend & DB"  },
  { name: "Spring Boot",        color: "#6db33f", cat: "Backend & DB"  },
  { name: "Spring MVC",         color: "#6db33f", cat: "Backend & DB"  },
  { name: "Spring Security",    color: "#6db33f", cat: "Backend & DB"  },
  { name: "Hibernate/JPA",      color: "#bcae79", cat: "Backend & DB"  },
  { name: "MySQL",              color: "#4479a1", cat: "Backend & DB"  },
  { name: "Redis",              color: "#dc382d", cat: "Backend & DB"  },
  // { name: "Kafka",              color: "#a855f7", cat: "Backend & DB"  },
  // { name: "Bash",               color: "#4eaa25", cat: "Backend & DB"  },

  // Cloud & CI/CD
  { name: "Jenkins",            color: "#d33833", cat: "Cloud & CI/CD" },
  { name: "Docker",             color: "#2496ed", cat: "Cloud & CI/CD" },
  { name: "GitHub",     color: "#2088ff", cat: "Cloud & CI/CD" },
  { name: "SonarQube",          color: "#4e9bcd", cat: "Cloud & CI/CD" },
  { name: "CI/CD ",color: "#22d3ee", cat: "Cloud & CI/CD" },
  { name: "AWS (EC2, S3, VPC)", color: "#ff9900", cat: "Cloud & CI/CD" },

  // Frontend
  { name: "React.js",           color: "#61dafb", cat: "Frontend"      },

  // Tools
  { name: "Git",                color: "#f05032", cat: "Tools"         },
  { name: "GitHub",             color: "#e0e0e0", cat: "Tools"         },
  { name: "Maven",              color: "#c71a36", cat: "Tools"         },
  { name: "JIRA",               color: "#0052cc", cat: "Tools"         },
  { name: "Agile / Scrum",      color: "#34d399", cat: "Tools"         },

  // AI
  { name: "Generative AI",      color: "#58f795", cat: "AI"            },
  { name: "LLM APIs",           color: "#63e6f5", cat: "AI"            },
];

// random stagger delay per skill — safe regardless of array length
const DELAYS = SKILLS.map(() => Math.random() * 0.5);

// ── SKILL PILL ────────────────────────────────────────────
const SkillPill = ({ skill, delay, active, anyHovered, onHover, onLeave, inView }) => {
  const [hovered, setHovered] = useState(false);
  const isDimmed = anyHovered && !hovered;
  const isHidden = !active;

  return (
    <div
      className={`
        skill-pill
        ${inView && active  ? "skill-pill--visible"  : ""}
        ${isHidden          ? "skill-pill--hidden"   : ""}
        ${hovered           ? "skill-pill--hovered"  : ""}
        ${isDimmed          ? "skill-pill--dimmed"   : ""}
      `}
      style={{
        "--col":   skill.color,
        "--tx":    "0px",
        "--ty":    "30px",
        "--delay": `${delay}s`,
      }}
      onMouseEnter={() => { setHovered(true);  onHover(); }}
      onMouseLeave={() => { setHovered(false); onLeave(); }}
    >
      {/* glow blob behind pill */}
      <div className="pill-glow" />

      {/* dot */}
      <span className="pill-dot" />

      {/* name */}
      <span className="pill-name">{skill.name}</span>
    </div>
  );
};

// ── MAIN ─────────────────────────────────────────────────
const Skills = () => {
  const [activeCat,  setActiveCat]  = useState("All");
  const [anyHovered, setAnyHovered] = useState(false);
  const [inView,     setInView]     = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleCat = (cat) => {
    setActiveCat(cat);
  };

  const filteredSkills = SKILLS.filter(
    (skill) => activeCat === "All" || activeCat === skill.cat
  );

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="skills-container">

        {/* label */}
        <div className={`skills-label ${inView ? "vis" : ""}`}>
          <span className="skills-label-dot" />
          Technical Skills
        </div>

        {/* headline */}
        <h2 className={`skills-headline ${inView ? "vis" : ""}`}>
          The Stack I Test &amp; Ship With
        </h2>

        {/* category filters */}
        <div className={`skills-filters ${inView ? "vis" : ""}`}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCat === cat ? "filter-btn--active" : ""}`}
              onClick={() => handleCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* pills */}
        <div className="skills-pills-outer">
          <div className="skills-pills">
            {filteredSkills.map((skill) => {
              const originalIndex = SKILLS.indexOf(skill);
              return (
                <SkillPill
                  key={skill.name}
                  skill={skill}
                  delay={DELAYS[originalIndex]}
                  active={true}
                  anyHovered={anyHovered}
                  onHover={() => setAnyHovered(true)}
                  onLeave={() => setAnyHovered(false)}
                  inView={inView}
                />
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;