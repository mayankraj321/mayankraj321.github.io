/* =========================================================
   Mayank Raj — Portfolio · content + interactions
   Edit the DATA section to update the site.
   ========================================================= */

/* ======================= DATA ======================= */
const PROJECTS = [
  {
    id: "advisorcloud",
    title: "AdvisorCloud.co.uk",
    org: "Cloud Dev Teams · UK FinTech SaaS",
    period: "2021 – 2026",
    category: "fintech",
    tag: "FinTech",
    icon: "💷",
    featured: true,
    summary:
      "Cloud-based financial advisory platform managing the lifecycle of advisers, employees and clients — with payment processing, remuneration, reporting and secure document storage.",
    metrics: [
      { v: "25–30%", l: "faster data loading" },
      { v: "3", l: "payment cadences" },
      { v: "Multi-org", l: "incl. NGOs" },
    ],
    stack: ["Angular 15", "ASP.NET Core Web API", "C#", "EF Core", "SQL Server 2022", "Azure", "Azure Blob", "Azure Functions"],
    contributions: [
      "Designed and delivered RESTful APIs with ASP.NET Core Web API and EF Core powering core business functionality.",
      "Built API-driven modules for monthly, periodic and one-time payments across multiple client organisations and NGOs.",
      "Crafted responsive, reusable Angular 15 components to improve usability.",
      "Implemented secure authentication, authorisation and role-based access control.",
      "Integrated third-party financial services, valuation feeds and document management via APIs.",
      "Delivered modules for client management, remuneration processing, reporting, document storage and workflow automation.",
      "Managed Azure deployments (App Services, Functions, CI/CD) and supported production environments.",
      "Mentored junior developers and led code reviews in an Agile/Scrum team of 5.",
    ],
    impact: [
      "Optimised SQL Server queries, stored procedures, indexes and LINQ — improving application and data-loading performance by 25–30%.",
      "Significantly reduced report generation time and accelerated large Excel exports of employee, adviser and client records.",
      "Secure storage and retrieval of business-critical documents through Azure Blob Storage.",
      "Improved maintainability by introducing CQRS and Clean Architecture patterns.",
    ],
    arch: {
      layers: [
        [{ n: "Angular 15 SPA", s: "advisers · clients · admins", c: "client" }],
        [{ n: "ASP.NET Core Web API", s: "Clean Architecture · CQRS", c: "gw" }],
        [
          { n: "Client & Adviser", s: "lifecycle mgmt", c: "svc" },
          { n: "Payments", s: "monthly · periodic · one-time", c: "svc" },
          { n: "Remuneration", s: "processing", c: "svc" },
          { n: "Reporting", s: "Excel exports", c: "svc" },
          { n: "Documents", s: "workflow", c: "svc" },
        ],
        [
          { n: "SQL Server 2022", s: "EF Core · tuned SPs", c: "data" },
          { n: "Azure Blob Storage", s: "documents", c: "data" },
          { n: "3rd-party feeds", s: "valuations · finance", c: "data" },
        ],
      ],
      note: "Hosted on Azure App Services with Azure Functions for background work and CI/CD pipelines for releases.",
    },
  },
  {
    id: "covid",
    title: "COVID-19 Patient Management System",
    org: "CARE India · Public Health",
    period: "2020 – 2021",
    category: "health",
    tag: "Healthcare",
    icon: "🏥",
    summary:
      "Web system used across district hospitals to manage COVID-19 patients during the pandemic — built for high availability and data accuracy under heavy load.",
    metrics: [
      { v: "District-wide", l: "hospital rollout" },
      { v: "RBAC", l: "secured workflows" },
    ],
    stack: ["C#", "ASP.NET MVC", "Razor Pages", "SQL Server", "jQuery", "Ajax"],
    contributions: [
      "Developed and maintained the patient management system used across district hospitals.",
      "Implemented role-based access control and data management workflows with ASP.NET MVC.",
      "Engineered web solutions for wider government healthcare programmes.",
    ],
    impact: [
      "Kept the system stable and available during periods of peak user traffic.",
      "Improved data accuracy for critical public-health reporting.",
      "Optimised performance and reliability as demand increased.",
    ],
    arch: {
      layers: [
        [{ n: "Hospital staff UI", s: "Razor · jQuery · Ajax", c: "client" }],
        [{ n: "ASP.NET MVC", s: "RBAC · validation", c: "gw" }],
        [
          { n: "Patient records", s: "admission → discharge", c: "svc" },
          { n: "District dashboards", s: "reporting", c: "svc" },
          { n: "User & roles", s: "access control", c: "svc" },
        ],
        [{ n: "SQL Server", s: "central data store", c: "data" }],
      ],
      note: "Built for high availability during the pandemic's peak demand.",
    },
  },
  {
    id: "erp",
    title: "ERP / Office Management System",
    org: "Enterprise microservices platform",
    period: "Enterprise",
    category: "enterprise",
    tag: "Microservices",
    icon: "🏢",
    featured: true,
    summary:
      "Enterprise office-management suite decomposed into independently deployable microservices for HR, Asset, Travel and Document management — with a React front end and Azure cloud-native services.",
    metrics: [
      { v: "4", l: "independent services" },
      { v: "CQRS", l: "+ MediatR" },
      { v: "JWT", l: "+ RBAC across services" },
    ],
    stack: ["ASP.NET Core MVC", "ASP.NET Core Web API", "C#", "React", "EF Core", "SQL Server", "Microservices", "CQRS", "MediatR", "JWT", "Azure Functions", "Azure Blob"],
    contributions: [
      "Gathered requirements with stakeholders and shaped system design for enterprise office processes.",
      "Designed a microservices architecture splitting HR, Asset, Travel and Document Management into independently deployable services.",
      "Built React forms, data grids, dashboards, filtering and validation for each module.",
      "Implemented CQRS with MediatR to separate reads from writes, improving testability and performance.",
      "Secured service-to-service APIs with JWT authentication and RBAC.",
      "Added asynchronous, event-driven communication to reduce coupling between services.",
      "Established CI/CD pipelines for automated build, test and deploy to Azure.",
    ],
    impact: [
      "Significantly faster report generation and dashboards through SQL Server and EF Core optimisation.",
      "Better responsiveness and fewer service dependencies through event-driven patterns.",
      "Clean Architecture + SOLID kept the codebase maintainable as modules grew.",
    ],
    arch: {
      layers: [
        [{ n: "React front end", s: "forms · grids · dashboards", c: "client" }],
        [{ n: "API layer", s: "JWT · RBAC", c: "gw" }],
        [
          { n: "HR Service", s: "employee lifecycle", c: "svc" },
          { n: "Asset Service", s: "tracking", c: "svc" },
          { n: "Travel Service", s: "approvals", c: "svc" },
          { n: "Document Service", s: "storage", c: "svc" },
        ],
        [
          { n: "SQL Server", s: "per-service data", c: "data" },
          { n: "Azure Blob", s: "documents", c: "data" },
          { n: "Azure Functions", s: "async / events", c: "data" },
        ],
      ],
      note: "Each service: Clean Architecture · CQRS commands/queries dispatched via MediatR · deployed independently to Azure.",
    },
  },
  {
    id: "recruitment",
    title: "Recruitment & Job Application Platform",
    org: "CARE India · Government programmes",
    period: "2015 – 2018",
    category: "gov",
    tag: "GovTech",
    icon: "📝",
    summary:
      "Online recruitment and job-application platforms with automated calculation logic that streamlined candidate evaluation and processing.",
    metrics: [
      { v: "Automated", l: "candidate scoring" },
      { v: "End-to-end", l: "application flow" },
    ],
    stack: ["C#", "ASP.NET MVC", "Razor Pages", "SQL Server", "HTML5", "CSS", "JavaScript"],
    contributions: [
      "Developed recruitment and job application platforms with automated calculation logic.",
      "Built candidate evaluation and processing workflows.",
      "Shipped feature upgrades, bug fixes and ongoing maintenance.",
    ],
    impact: [
      "Streamlined candidate evaluation by replacing manual calculations.",
      "Improved performance and user experience of existing applications.",
    ],
    arch: {
      layers: [
        [{ n: "Applicant portal", s: "HTML5 · JS", c: "client" }],
        [{ n: "ASP.NET MVC", s: "Razor Pages", c: "gw" }],
        [
          { n: "Application intake", s: "forms", c: "svc" },
          { n: "Scoring engine", s: "automated calc", c: "svc" },
          { n: "Admin review", s: "shortlisting", c: "svc" },
        ],
        [{ n: "SQL Server", s: "candidates · results", c: "data" }],
      ],
      note: "Rule-based scoring removed manual effort from candidate evaluation.",
    },
  },
  {
    id: "immigration",
    title: "Education & Immigration Management",
    org: "KSNR Immigration Pvt. Ltd.",
    period: "2018 – 2020",
    category: "enterprise",
    tag: "Enterprise",
    icon: "🎓",
    summary:
      "Enterprise web applications supporting end-to-end education and immigration business processes — from student enquiries to case management.",
    metrics: [
      { v: "End-to-end", l: "business processes" },
      { v: "EF", l: "data layer design" },
    ],
    stack: ["C#", "ASP.NET Core", "Razor Pages", "Entity Framework", "SQL Server", "jQuery"],
    contributions: [
      "Engineered enterprise web applications for education and immigration management.",
      "Designed database schemas and business logic with Entity Framework.",
      "Owned deployments and production support.",
    ],
    impact: [
      "Efficient data management and application performance through well-structured schemas.",
      "Operational stability and availability through hands-on production support.",
    ],
    arch: {
      layers: [
        [{ n: "Staff & client UI", s: "Razor · jQuery", c: "client" }],
        [{ n: "ASP.NET Core", s: "business logic", c: "gw" }],
        [
          { n: "Enquiries & leads", s: "CRM", c: "svc" },
          { n: "Applications", s: "education · visa", c: "svc" },
          { n: "Case tracking", s: "status workflow", c: "svc" },
        ],
        [{ n: "SQL Server", s: "Entity Framework", c: "data" }],
      ],
      note: "Schema-first design with Entity Framework for reliable case data.",
    },
  },
  {
    id: "govportals",
    title: "Government Service Portals",
    org: "CARE India · Digital governance",
    period: "2015 – 2018",
    category: "gov",
    tag: "GovTech",
    icon: "🏛️",
    summary:
      "Multiple government portals supporting public-service initiatives and digital-governance programmes, maintained and continuously improved over several years.",
    metrics: [
      { v: "Multiple", l: "public portals" },
      { v: "3 yrs", l: "continuous delivery" },
    ],
    stack: ["C#", "ASP.NET MVC", "Razor Pages", "SQL Server", "HTML5", "CSS", "JavaScript"],
    contributions: [
      "Engineered and maintained multiple government portals.",
      "Delivered feature upgrades, bug fixes and maintenance releases.",
    ],
    impact: [
      "Improved system performance and user experience for citizen-facing services.",
      "Supported critical public-service and digital-governance initiatives.",
    ],
    arch: {
      layers: [
        [{ n: "Citizen-facing portals", s: "HTML5 · CSS · JS", c: "client" }],
        [{ n: "ASP.NET MVC", s: "Razor Pages", c: "gw" }],
        [
          { n: "Scheme info", s: "content", c: "svc" },
          { n: "Applications", s: "public services", c: "svc" },
          { n: "Admin", s: "management", c: "svc" },
        ],
        [{ n: "SQL Server", s: "", c: "data" }],
      ],
      note: "Long-running portals improved through regular feature releases.",
    },
  },
];

const SKILLS = [
  {
    group: "Backend", icon: "⚙️",
    items: [
      { n: "C#", used: ["advisorcloud", "erp", "covid", "recruitment", "immigration", "govportals"] },
      { n: ".NET Core / ASP.NET Core", used: ["advisorcloud", "erp", "immigration"] },
      { n: "ASP.NET MVC", used: ["covid", "recruitment", "govportals", "erp"] },
      { n: "Web API / REST", used: ["advisorcloud", "erp"] },
      { n: "Razor Pages", used: ["covid", "recruitment", "immigration", "govportals"] },
    ],
  },
  {
    group: "Architecture", icon: "🏗️",
    items: [
      { n: "Clean Architecture", used: ["advisorcloud", "erp"] },
      { n: "Microservices", used: ["erp"] },
      { n: "CQRS", used: ["advisorcloud", "erp"] },
      { n: "MediatR", used: ["erp", "advisorcloud"] },
      { n: "Event-Driven", used: ["erp"] },
      { n: "SOLID & Design Patterns", used: ["erp", "advisorcloud"] },
      { n: "Distributed Systems", used: ["erp"] },
    ],
  },
  {
    group: "Frontend", icon: "🎨",
    items: [
      { n: "Angular", used: ["advisorcloud"] },
      { n: "React", used: ["erp"] },
      { n: "JavaScript", used: ["recruitment", "govportals", "covid", "immigration"] },
      { n: "jQuery / Ajax", used: ["covid", "immigration"] },
      { n: "HTML5 / CSS3", used: ["advisorcloud", "recruitment", "govportals"] },
    ],
  },
  {
    group: "Data", icon: "🗄️",
    items: [
      { n: "SQL Server", used: ["advisorcloud", "erp", "covid", "recruitment", "immigration", "govportals"] },
      { n: "Entity Framework / EF Core", used: ["advisorcloud", "erp", "immigration"] },
      { n: "LINQ", used: ["advisorcloud", "erp"] },
      { n: "ADO.NET", used: ["govportals", "recruitment"] },
      { n: "Query & Index Tuning", used: ["advisorcloud", "erp"] },
    ],
  },
  {
    group: "Cloud & DevOps", icon: "☁️",
    items: [
      { n: "Azure App Services", used: ["advisorcloud", "erp"] },
      { n: "Azure Functions", used: ["advisorcloud", "erp"] },
      { n: "Azure Blob Storage", used: ["advisorcloud", "erp"] },
      { n: "CI/CD Pipelines", used: ["advisorcloud", "erp"] },
      { n: "Git / TFS", used: ["advisorcloud", "erp", "covid", "immigration"] },
    ],
  },
  {
    group: "AI-Assisted Development", icon: "🤖",
    items: [
      { n: "GitHub Copilot", used: [], note: "Daily pair-programmer for scaffolding APIs, writing tests and refactoring." },
      { n: "Cursor AI", used: [], note: "AI-native editor for codebase-wide changes, explanations and fast iteration." },
      { n: "Kiro", used: [], note: "Spec-driven AI development: turning requirements into designs, tasks and code." },
    ],
  },
  {
    group: "Security", icon: "🔐",
    items: [
      { n: "JWT Authentication", used: ["erp"] },
      { n: "Role-Based Access Control", used: ["advisorcloud", "erp", "covid"] },
      { n: "Secure Document Storage", used: ["advisorcloud", "erp"] },
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Senior Software Developer",
    org: "Cloud Dev Teams Pvt. Ltd. — Adviser Cloud (UK Finance)",
    date: "Jun 2021 — Apr 2026",
    current: true,
    summary: "Scalable C# / ASP.NET Core APIs and Angular front ends for a UK financial SaaS platform, deployed on Azure.",
    points: [
      "Engineered scalable ASP.NET Core Web APIs for complex business and payment-management requirements.",
      "Integrated RESTful services with Angular front ends for seamless data exchange.",
      "Improved SQL query efficiency, driving a 25–30% boost in application and data-loading performance.",
      "Orchestrated deployments on Azure App Services for scalability, reliability and availability.",
      "Used Azure Blob Storage for secure document storage, data management and file processing.",
      "Contributed to architecture with scalable design principles, CQRS and Clean Architecture.",
      "Mentored junior developers and ran code reviews to raise coding standards.",
    ],
  },
  {
    role: "Software Developer",
    org: "CARE India",
    date: "Apr 2020 — May 2021",
    summary: "Web solutions for government healthcare programmes, including a COVID-19 patient management system.",
    points: [
      "Developed and sustained a COVID-19 patient management system used across district hospitals.",
      "Implemented role-based access control and data workflows using ASP.NET MVC.",
      "Kept systems stable during high-traffic periods through performance optimisation.",
    ],
    tech: "C#, ASP.NET MVC, Razor Pages, SQL Server, jQuery, Ajax",
  },
  {
    role: "Software Engineer",
    org: "KSNR Immigration Pvt. Ltd.",
    date: "Sep 2018 — Mar 2020",
    summary: "Enterprise web applications for education and immigration management.",
    points: [
      "Engineered applications supporting end-to-end education and immigration processes.",
      "Structured database schemas and business logic with Entity Framework.",
      "Owned deployments and production support for stability and availability.",
    ],
    tech: "C#, ASP.NET Core, Razor Pages, SQL Server, jQuery, Entity Framework",
  },
  {
    role: "Software Developer",
    org: "CARE India",
    date: "Jun 2015 — Aug 2018",
    summary: "Government portals and recruitment platforms for public-service programmes.",
    points: [
      "Engineered and maintained multiple government portals for digital-governance programmes.",
      "Built recruitment platforms with automated calculation logic for candidate evaluation.",
      "Delivered feature upgrades, bug fixes and performance improvements.",
    ],
    tech: "C#, ASP.NET MVC, Razor Pages, SQL Server, HTML5, CSS, JavaScript",
  },
];

const ROLES = [
  "Senior .NET Software Engineer",
  "Backend & API Architect",
  "Azure Cloud Developer",
  "AI-Assisted Full-Stack Developer",
];

/* ======================= HELPERS ======================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const arrow = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ======================= THEME ======================= */
(function theme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (window.matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });
})();

/* ======================= NAV ======================= */
(function nav() {
  const navEl = $("#nav"), links = $("#navLinks"), btn = $("#menuBtn"), bar = $(".scroll-progress");
  const onScroll = () => {
    navEl.classList.toggle("scrolled", window.scrollY > 10);
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }));

  // active link highlighting
  const map = new Map($$("a", links).map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        map.forEach((a) => a.classList.remove("active"));
        map.get(e.target.id)?.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
})();

/* ======================= TYPED ROLE ======================= */
(function typed() {
  const el = $("#typed");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = ROLES[0]; return; }
  let r = 0, i = 0, del = false;
  (function tick() {
    const word = ROLES[r];
    el.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1800); }
    if (del && i === 0) { del = false; r = (r + 1) % ROLES.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 70);
  })();
})();

/* ======================= PROJECTS ======================= */
function renderProjects() {
  const grid = $("#projectsGrid");
  grid.innerHTML = PROJECTS.map((p) => `
    <button class="project reveal ${p.featured ? "featured" : ""}" data-id="${p.id}" data-cat="${p.category}" aria-label="Open details for ${esc(p.title)}">
      <div class="p-top"><span class="p-icon">${p.icon}</span><span class="p-tag">${esc(p.tag)}</span></div>
      <h3>${esc(p.title)}</h3>
      <div class="p-org">${esc(p.org)} · ${esc(p.period)}</div>
      <p class="p-desc">${esc(p.summary)}</p>
      ${p.featured ? `<div class="p-metrics">${p.metrics.map((m) => `<div><strong>${esc(m.v)}</strong><span>${esc(m.l)}</span></div>`).join("")}</div>` : ""}
      <div class="tags">${p.stack.slice(0, p.featured ? 8 : 4).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <span class="p-more">Explore project ${arrow}</span>
    </button>`).join("");

  $$(".project", grid).forEach((card) => {
    card.addEventListener("click", () => openProject(card.dataset.id));
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  $$(".filters .chip").forEach((chip) => chip.addEventListener("click", () => {
    $$(".filters .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    $$(".project", grid).forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("hide", !show);
      card.classList.toggle("featured", show && f === "all" && PROJECTS.find((p) => p.id === card.dataset.id).featured);
    });
  }));
}

function archHTML(a) {
  return `<div class="arch">${a.layers.map((row, i) => `
      ${i ? '<div class="arch-arrow">▼</div>' : ""}
      <div class="arch-row">${row.map((n) => `<div class="arch-node ${n.c}">${esc(n.n)}${n.s ? `<small>${esc(n.s)}</small>` : ""}</div>`).join("")}</div>`).join("")}
    </div><p class="arch-note">${esc(a.note)}</p>`;
}

let lastFocus = null;
function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  lastFocus = document.activeElement;
  $("#modalContent").innerHTML = `
    <div class="m-head">
      <span class="p-icon">${p.icon}</span>
      <div><h3 id="modalTitle">${esc(p.title)}</h3><p>${esc(p.org)} · ${esc(p.period)}</p></div>
    </div>
    <p style="color:var(--muted)">${esc(p.summary)}</p>
    <div class="p-metrics">${p.metrics.map((m) => `<div><strong>${esc(m.v)}</strong><span>${esc(m.l)}</span></div>`).join("")}</div>
    <div class="m-tabs" role="tablist">
      <button class="m-tab active" data-tab="arch" role="tab">Architecture</button>
      <button class="m-tab" data-tab="work" role="tab">What I built</button>
      <button class="m-tab" data-tab="impact" role="tab">Impact</button>
      <button class="m-tab" data-tab="stack" role="tab">Tech stack</button>
    </div>
    <div class="m-pane active" data-pane="arch">${archHTML(p.arch)}</div>
    <div class="m-pane" data-pane="work"><ul>${p.contributions.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
    <div class="m-pane" data-pane="impact"><ul>${p.impact.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
    <div class="m-pane" data-pane="stack"><div class="tags">${p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`;

  $$(".m-tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".m-tab").forEach((t) => t.classList.toggle("active", t === tab));
    $$(".m-pane").forEach((pn) => pn.classList.toggle("active", pn.dataset.pane === tab.dataset.tab));
  }));

  const modal = $("#modal");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  $(".modal-close").focus();
}
function closeModal() {
  $("#modal").hidden = true;
  document.body.style.overflow = "";
  lastFocus?.focus();
}
$$("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#modal").hidden) closeModal(); });

/* ======================= SKILLS ======================= */
function renderSkills() {
  const grid = $("#skillsGrid");
  grid.innerHTML = SKILLS.map((g, gi) => `
    <div class="skill-group reveal">
      <h3><span>${g.icon}</span>${esc(g.group)}</h3>
      <div class="skill-list">${g.items.map((s, si) => `<button class="skill" data-g="${gi}" data-s="${si}">${esc(s.n)}</button>`).join("")}</div>
    </div>`).join("");

  const show = (btn) => {
    const g = SKILLS[btn.dataset.g], s = g.items[btn.dataset.s];
    $$(".skill", grid).forEach((b) => b.classList.toggle("active", b === btn));
    $("#siTitle").textContent = s.n;
    if (s.used.length) {
      $("#siDesc").textContent = `${g.group} · used in ${s.used.length} project${s.used.length > 1 ? "s" : ""}:`;
      $("#siList").innerHTML = s.used.map((id) => {
        const p = PROJECTS.find((x) => x.id === id);
        return `<li><a href="#projects" data-open="${p.id}">${p.icon} ${esc(p.title)}</a><small>${esc(p.org)}</small></li>`;
      }).join("");
      $$("#siList [data-open]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openProject(a.dataset.open); }));
    } else {
      $("#siDesc").textContent = s.note || g.group;
      $("#siList").innerHTML = `<li>Part of my everyday workflow<small>From requirements and scaffolding to tests, refactoring and reviews</small></li>`;
    }
  };
  $$(".skill", grid).forEach((b) => {
    b.addEventListener("mouseenter", () => show(b));
    b.addEventListener("focus", () => show(b));
    b.addEventListener("click", () => show(b));
  });
  show($(".skill", grid));
}

/* ======================= EXPERIENCE ======================= */
function renderTimeline() {
  $("#timeline").innerHTML = EXPERIENCE.map((x, i) => `
    <li class="tl-item reveal ${x.current ? "current" : ""} ${i === 0 ? "open" : ""}">
      <span class="tl-dot"></span>
      <div class="tl-card">
        <div class="tl-head">
          <div><h3>${esc(x.role)}</h3><div class="tl-org">${esc(x.org)}</div></div>
          <span class="tl-date">${esc(x.date)}</span>
        </div>
        <p class="tl-summary">${esc(x.summary)}</p>
        <div class="tl-body"><div>
          <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          ${x.tech ? `<div class="tags">${x.tech.split(",").map((t) => `<span class="tag">${esc(t.trim())}</span>`).join("")}</div>` : ""}
        </div></div>
        <button class="tl-toggle" aria-expanded="${i === 0}">${i === 0 ? "Show less ↑" : "Show details ↓"}</button>
      </div>
    </li>`).join("");

  $$(".tl-item").forEach((item) => {
    const btn = $(".tl-toggle", item);
    const toggle = () => {
      const open = item.classList.toggle("open");
      btn.textContent = open ? "Show less ↑" : "Show details ↓";
      btn.setAttribute("aria-expanded", open);
    };
    btn.addEventListener("click", toggle);
    $(".tl-head", item).addEventListener("click", toggle);
  });
}

/* ======================= COUNTERS + REVEAL ======================= */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const num = $(".num", e.target) || (e.target.classList.contains("num") ? e.target : null);
      if (num && !num.dataset.done) countUp(num);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });
}
function countUp(el) {
  el.dataset.done = 1;
  const end = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
  const dur = 1400, t0 = performance.now();
  (function step(t) {
    const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
    el.textContent = (k < 1 && pre ? "" : pre) + v + suf;
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

/* ======================= CONTACT ======================= */
(function contact() {
  $$(".copy-btn").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast("Email copied to clipboard"); }
    catch { toast(b.dataset.copy); }
  }));

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    let ok = true;
    ["name", "email", "message"].forEach((n) => {
      const input = f.elements[n];
      const valid = input.value.trim() && (n !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));
      input.closest(".field").classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) { toast("Please fill in all fields correctly"); return; }
    const subject = `[Portfolio] ${f.topic.value} — ${f.name.value.trim()}`;
    const body = `${f.message.value.trim()}\n\n— ${f.name.value.trim()} (${f.email.value.trim()})`;
    location.href = `mailto:mayankraj321@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("Opening your email app…");
    f.reset();
  });
})();

/* ======================= INIT ======================= */
$("#year").textContent = new Date().getFullYear();
renderProjects();
renderSkills();
renderTimeline();
initReveal();
