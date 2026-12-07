
import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "acl-service-hours-v1";

const PROGRAMS = {
  ENV110: {
    name: "Campus Green Team",
    category: "Environment",
    emoji: "🌿",
    partner: "University Sustainability Office",
    description: "Join a passionate community of volunteers making campus greener through tree planting, recycling initiatives, environmental education, and sustainable living campaigns.",
    team: {
      "2025/26": {
        supervisors: ["Dr. Heba Lotfy"],
        coordinators: ["Malak Ashraf", "Ziad Hamdy"]
      },
      "2024/25": {
        supervisors: ["Dr. Sherif Galal"],
        coordinators: ["Jana Wael", "Seif Mostafa"]
      }
    }
  },
  EDU210: {
    name: "Peer Tutoring Circle",
    category: "Education",
    emoji: "📚",
    partner: "Student Learning Center",
    description: "Make learning accessible by supporting fellow students through academic mentoring, interactive tutoring sessions, and collaborative study activities.",
    team: {
      "2025/26": {
        supervisors: ["Dr. Nermine Aly"],
        coordinators: ["Hana Kamal", "Marwan Essam"]
      },
      "2024/25": {
        supervisors: ["Dr. Waleed Fouad"],
        coordinators: ["Laila Samy", "Kareem Ayman"]
      }
    }
  },
  HLT150: {
    name: "Blood Drive Crew",
    category: "Healthcare",
    emoji: "❤️",
    partner: "Regional Blood Bank",
    description: "Support lifesaving blood donation campaigns by assisting donors, coordinating events, and helping healthcare teams make every donation count.",
    team: {
      "2025/26": {
        supervisors: ["Dr. Amr Zaki"],
        coordinators: ["Salma Reda", "Omar Hesham"]
      },
      "2024/25": {
        supervisors: ["Dr. Mona Sabry", "Dr. Amr Zaki"],
        coordinators: ["Nadia Fikry", "Tarek Adel"]
      }
    }
  },
  COM305: {
    name: "Community Kitchen",
    category: "Community",
    emoji: "🥘",
    partner: "Neighbourhood Food Network",
    description: "Bring people together by preparing nutritious meals, organizing donations, distributing food, and supporting families in the local community.",
    team: {
      "2025/26": {
        supervisors: ["Dr. Ghada Ibrahim"],
        coordinators: ["Yasmin Talaat", "Hazem Farid"]
      },
      "2024/25": {
        supervisors: ["Dr. Ghada Ibrahim"],
        coordinators: ["Rania Saleh", "Mostafa Emad"]
      }
    }
  },
  TEC220: {
    name: "Digital Skills for Seniors",
    category: "Technology",
    emoji: "💻",
    partner: "City Community Library",
    description: "Bridge the digital divide by helping older adults build confidence with smartphones, computers, video calls, and everyday online services.",
    team: {
      "2025/26": {
        supervisors: ["Dr. Khaled Mourad"],
        coordinators: ["Reem Atef", "Ahmed Nabil"]
      },
      "2024/25": {
        supervisors: ["Dr. Inas Farag"],
        coordinators: ["Mai Yehia", "Bassem Hany"]
      }
    }
  }
};

const SEED_ENTRIES = [
  { id: "e1", programCode: "ENV110", hours: 3, reflection: "Planting day was well organised and the team lead explained every step.", owner: "you", name: "You", date: "2026-10-11" },
  { id: "e2", programCode: "EDU210", hours: 2, reflection: "Preparing examples beforehand made the tutoring session really effective.", owner: "other", name: "Habiba", date: "2026-10-08" },
  { id: "e3", programCode: "HLT150", hours: 6, reflection: "A long shift, but incredibly rewarding. Remember to bring water and snacks!", owner: "other", name: "Omar", date: "2026-10-03" },
  { id: "e4", programCode: "COM305", hours: 4, reflection: "Meal preparation went quickly once everyone understood their responsibilities.", owner: "you", name: "You", date: "2026-09-29" },
  { id: "e5", programCode: "TEC220", hours: 2, reflection: "Patience matters more than technical knowledge. Everyone was so appreciative.", owner: "other", name: "Lina", date: "2026-09-25" },
  { id: "e6", programCode: "ENV110", hours: 5, reflection: "The recycling audit took longer than expected, but we made real progress.", owner: "other", name: "Youssef", date: "2026-09-19" },
  { id: "e7", programCode: "EDU210", hours: 3, reflection: "The students asked amazing questions and the session was very interactive.", owner: "other", name: "Mariam", date: "2026-09-12" },
  { id: "e8", programCode: "HLT150", hours: 8, reflection: "", owner: "other", name: "Ali", date: "2026-09-05" },
  { id: "e9", programCode: "COM305", hours: 1, reflection: "A short but useful orientation session.", owner: "other", name: "Nour", date: "2026-08-28" },
  { id: "e10", programCode: "ENV110", hours: 2, reflection: "Excellent experience for anyone volunteering for the first time.", owner: "other", name: "Farah", date: "2026-08-20" }
];

function loadEntries() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return SEED_ENTRIES;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : SEED_ENTRIES;
  } catch {
    return SEED_ENTRIES;
  }
}

function getProgram(code) {
  return PROGRAMS[code] || {
    name: "Program details not yet added",
    partner: "Not available",
    description: "Program details not yet added.",
    category: "Other",
    emoji: "✨",
    team: {}
  };
}

function getRoute() {
  const match = window.location.hash.match(/^#\/programs\/([^/?#]+)$/);
  if (!match) return "";
  try {
    return decodeURIComponent(match[1]).toUpperCase();
  } catch {
    return "";
  }
}

function sumHours(entries) {
  return entries.reduce((sum, entry) => sum + Number(entry.hours), 0);
}

function averageHours(entries) {
  return entries.length
    ? (sumHours(entries) / entries.length).toFixed(1)
    : "0.0";
}

function formatDate(date) {
  return new Date(date + "T12:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function Icon({ name, size = 20 }) {
  const icons = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    compass: <><circle cx="12" cy="12" r="9"/><path d="m15 9-2 5-5 2 2-5z"/></>,
    activity: <path d="M3 12h4l3-7 4 14 3-7h4"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    users: <><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 4a4 4 0 0 1 0 7M22 21v-2a5 5 0 0 0-4-5"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    edit: <><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="m14 7 3 3"/></>,
    close: <path d="M18 6 6 18M6 6l12 12"/>,
    check: <path d="m4 12 5 5L20 6"/>,
    reset: <><path d="M3 12a9 9 0 1 0 3-7"/><path d="M3 3v6h6"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    building: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4M8 8h2m4 0h2"/></>,
    spark: <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></>,
    filter: <path d="M4 6h16M7 12h10M10 18h4"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    trophy: <><path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 6H4v3a3 3 0 0 0 3 3m10-6h3v3a3 3 0 0 1-3 3"/></>
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] || icons.spark}
    </svg>
  );
}

function StatCard({ icon, label, value, subtext, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon name={icon} size={23}/>
      </div>
      <div className="stat-info">
        <p>{label}</p>
        <h2>{value}</h2>
        <span>{subtext}</span>
      </div>
    </div>
  );
}

function EntryCard({ entry, onOpenProgram, onEdit }) {
  const program = getProgram(entry.programCode);

  return (
    <article className="entry-card">
      <div className="entry-person">
        <div className="person-avatar">{entry.name[0]}</div>
        <div>
          <strong>{entry.name}</strong>
          <small>{formatDate(entry.date)}</small>
        </div>
        <span className="hours-pill">{entry.hours}h</span>
      </div>

      <button
        className="entry-program"
        onClick={() => onOpenProgram(entry.programCode)}
      >
        <span>{program.emoji}</span>
        {program.name === "Program details not yet added"
          ? entry.programCode
          : program.name}
        <Icon name="arrow" size={15}/>
      </button>

      <p className="reflection">
        {entry.reflection || "No reflection was provided."}
      </p>

      <div className="entry-bottom">
        <span className="code-pill">{entry.programCode}</span>

        {entry.owner === "you" ? (
          <button
            className="edit-button"
            onClick={() => onEdit(entry)}
          >
            <Icon name="edit" size={15}/>
            Edit entry
          </button>
        ) : (
          <span className="community-label">Volunteer story</span>
        )}
      </div>
    </article>
  );
}

function ProgramCard({ code, entries, mine, onOpen }) {
  const program = getProgram(code);
  const logs = entries.filter(e => e.programCode === code);
  const logged = mine.some(e => e.programCode === code);

  return (
    <article className="program-card">
      <div className="program-art">
        <span className="program-emoji">{program.emoji}</span>
        <span className="category-badge">{program.category}</span>
      </div>

      <span className="program-code">{code} · {program.partner}</span>
      <h3>{program.name}</h3>
      <p>{program.description}</p>

      <div className="program-stats">
        <span>◷ {averageHours(logs)}h average</span>
        <span>♧ {logs.length} entries</span>
      </div>

      <div className="program-footer">
        <button onClick={() => onOpen(code)}>
          Explore program <Icon name="arrow" size={16}/>
        </button>
        {logged && <span className="logged-label">✓ Logged</span>}
      </div>
    </article>
  );
}

export default function App() {
  const [entries, setEntries] = useState(loadEntries);
  const [page, setPage] = useState("Dashboard");
  const [route, setRoute] = useState(getRoute);
  const [detailTab, setDetailTab] = useState("Overview");

  const [search, setSearch] = useState("");
  const [hoursFilter, setHoursFilter] = useState("all");
  const [lookup, setLookup] = useState("ENV110");

  const [form, setForm] = useState(null);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    const handleHash = () => {
      setRoute(getRoute());
      setDetailTab("Overview");
    };

    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    const handleEscape = e => {
      if (e.key === "Escape") {
        setForm(null);
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const myEntries = entries.filter(e => e.owner === "you");
  const activePrograms = new Set(entries.map(e => e.programCode)).size;

  const programCodes = [
    ...new Set([
      ...Object.keys(PROGRAMS),
      ...entries.map(e => e.programCode)
    ])
  ];

  const lookupCode = lookup.trim().toUpperCase();

  const lookupEntries = entries.filter(
    e => e.programCode === lookupCode
  );

  const detailEntries = entries.filter(
    e => e.programCode === route
  );

  const distribution = Array.from({ length: 8 }, (_, index) => ({
    hours: index + 1,
    count: entries.filter(e => Number(e.hours) === index + 1).length
  }));

  const maxCount = Math.max(
    1,
    ...distribution.map(item => item.count)
  );

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      if (page === "My log" && entry.owner !== "you") {
        return false;
      }

      if (
        hoursFilter !== "all" &&
        Number(entry.hours) !== Number(hoursFilter)
      ) {
        return false;
      }

      const searchable = [
        entry.programCode,
        entry.name,
        entry.reflection
      ].join(" ").toLowerCase();

      return searchable.includes(search.trim().toLowerCase());
    });
  }, [entries, page, hoursFilter, search]);

  function navigate(nextPage) {
    setPage(nextPage);
    setRoute("");
    setSearch("");
    setHoursFilter("all");
    setMobileOpen(false);

    window.location.hash = "#/";
    window.scrollTo(0, 0);
  }

  function openProgram(code) {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return;

    setRoute(normalized);
    setDetailTab("Overview");
    setMobileOpen(false);

    window.location.hash =
      `#/programs/${encodeURIComponent(normalized)}`;

    window.scrollTo(0, 0);
  }

  function openForm(entry = null, code = "") {
    if (entry && entry.owner !== "you") return;

    setFormError("");
    setMobileOpen(false);

    setForm({
      id: entry?.id || null,
      programCode: entry?.programCode || code,
      hours: entry ? String(entry.hours) : "",
      reflection: entry?.reflection || ""
    });
  }

  function saveEntry(event) {
    event.preventDefault();
    if (!form) return;

    const code = form.programCode.trim().toUpperCase();
    const hours = String(form.hours).trim();

    if (!code) {
      setFormError("Please enter a program code.");
      return;
    }

    if (!/^[1-8]$/.test(hours)) {
      setFormError("Hours must be a whole number from 1 to 8.");
      return;
    }

    const duplicate = entries.some(
      e =>
        e.owner === "you" &&
        e.programCode === code &&
        e.id !== form.id
    );

    if (duplicate) {
      setFormError(
        "You have already logged hours for this program. Edit your existing entry instead."
      );
      return;
    }

    if (
      form.id &&
      !entries.some(e => e.id === form.id && e.owner === "you")
    ) {
      setFormError("You can only edit your own entries.");
      return;
    }

    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");

    const updated = {
      programCode: code,
      hours: Number(hours),
      reflection: form.reflection.trim(),
      owner: "you",
      name: "You",
      date: localDate
    };

    if (form.id) {
      setEntries(previous =>
        previous.map(entry =>
          entry.id === form.id
            ? { ...entry, ...updated, date: entry.date }
            : entry
        )
      );
      setNotice("Your entry was updated successfully.");
    } else {
      setEntries(previous => [
        {
          id: `entry-${Date.now()}`,
          ...updated
        },
        ...previous
      ]);
      setNotice("Your volunteering hours were saved successfully.");
    }

    setForm(null);
  }

  function resetData() {
    const confirmed = window.confirm(
      "Restore all original example records? Your changes will be lost."
    );

    if (!confirmed) return;

    setEntries(SEED_ENTRIES.map(entry => ({ ...entry })));
    setLookup("ENV110");
    setForm(null);
    setNotice("Example data has been restored.");
    navigate("Dashboard");
  }

  const navItems = [
    { label: "Dashboard", icon: "dashboard" },
    { label: "Explore programs", icon: "compass" },
    { label: "Activity feed", icon: "activity" },
    { label: "My log", icon: "clock" }
  ];

  return (
    <div className="app-shell">

      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">
            <Icon name="heart" size={24}/>
          </div>

          <div className="brand-text">
            <h2>good<span>hours.</span></h2>
            <small>COMMUNITY IMPACT HUB</small>
          </div>
        </div>

        <p className="nav-title">WORKSPACE</p>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button
              key={item.label}
              className={`nav-link ${
                !route && page === item.label ? "active" : ""
              }`}
              onClick={() => navigate(item.label)}
            >
              <Icon name={item.icon}/>
              <span>{item.label}</span>

              {item.label === "My log" && (
                <b>{myEntries.length}</b>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="impact-box">
            <span>💙</span>
            <h3>Every hour matters.</h3>
            <p>
              Small actions create meaningful change.
              Find your next opportunity.
            </p>

            <button onClick={() => navigate("Explore programs")}>
              Explore opportunities →
            </button>
          </div>

          <div className="profile">
            <div className="person-avatar">Y</div>
            <div>
              <strong>You</strong>
              <small>Student volunteer</small>
            </div>
            <span className="online-dot"/>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* MAIN WORKSPACE */}
      <div className="workspace">

        <header className="topbar">
          <div className="breadcrumbs">
            <button
              className="mobile-menu"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Icon name="menu"/>
            </button>

            <span>Workspace</span>
            <span>›</span>
            <strong>{route ? "Program details" : page}</strong>
          </div>

          <div className="top-actions">
            <span className="academic-year">
              ● Academic year 2025/26
            </span>

            <button
              className="primary-button"
              onClick={() => openForm()}
            >
              <Icon name="plus" size={17}/>
              Log hours
            </button>

            <div className="top-avatar">Y</div>
          </div>
        </header>

        <main className="main-content">

          {notice && (
            <div className="toast" role="status">
              <Icon name="check"/>
              {notice}
              <button
                aria-label="Dismiss notification"
                onClick={() => setNotice("")}
              >
                ×
              </button>
            </div>
          )}

          {/* PROGRAM DETAILS PAGE */}
          {route ? (
            <>
              <button
                className="back-button"
                onClick={() => navigate("Explore programs")}
              >
                ← Back to programs
              </button>

              <section className="program-hero">
                <div>
                  <span className="hero-tag">
                    COMMUNITY SERVICE PROGRAM · {route}
                  </span>

                  <h1>{getProgram(route).name}</h1>

                  <p>
                    <Icon name="building" size={17}/>
                    {getProgram(route).partner}
                  </p>

                  <button
                    className="white-button"
                    onClick={() => openForm(null, route)}
                  >
                    <Icon name="plus" size={17}/>
                    Log hours for this program
                  </button>
                </div>

                <div className="program-hero-emoji">
                  {getProgram(route).emoji}
                </div>
              </section>

              <div className="stats-grid three">
                <StatCard
                  icon="clock"
                  color="blue"
                  label="Total hours"
                  value={`${sumHours(detailEntries)}h`}
                  subtext="Time contributed"
                />

                <StatCard
                  icon="activity"
                  color="purple"
                  label="Average hours"
                  value={`${averageHours(detailEntries)}h`}
                  subtext="Per entry"
                />

                <StatCard
                  icon="users"
                  color="green"
                  label="Volunteer entries"
                  value={detailEntries.length}
                  subtext="Shared experiences"
                />
              </div>

              <div className="detail-tabs">
                {["Overview", "Program team", "Volunteer stories"].map(tab => (
                  <button
                    key={tab}
                    className={detailTab === tab ? "selected" : ""}
                    onClick={() => setDetailTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {detailTab === "Overview" && (
                <div className="detail-grid">

                  <section className="panel">
                    <span className="eyebrow">
                      GET TO KNOW THE PROGRAM
                    </span>

                    <h2>About this opportunity</h2>

                    <p className="about-text">
                      {getProgram(route).description}
                    </p>

                    <div className="info-row">
                      <Icon name="building"/>
                      <div>
                        <small>Partner organisation</small>
                        <strong>{getProgram(route).partner}</strong>
                      </div>
                    </div>

                    <div className="info-row">
                      <Icon name="compass"/>
                      <div>
                        <small>Program code</small>
                        <strong>{route}</strong>
                      </div>
                    </div>
                  </section>

                  <section className="panel">
                    <span className="eyebrow">
                      FROM THE COMMUNITY
                    </span>

                    <h2>Volunteer perspectives</h2>

                    {detailEntries
                      .filter(entry => entry.reflection)
                      .slice(0, 3)
                      .map(entry => (
                        <div className="quote" key={entry.id}>
                          <p>“{entry.reflection}”</p>
                          <small>
                            — {entry.name} · {entry.hours} hours
                          </small>
                        </div>
                      ))}

                    {!detailEntries.some(e => e.reflection) && (
                      <p className="muted">
                        No reflections are available yet.
                      </p>
                    )}

                    <button
                      className="text-link"
                      onClick={() => setDetailTab("Volunteer stories")}
                    >
                      View all entries →
                    </button>
                  </section>

                </div>
              )}

              {detailTab === "Program team" && (
                <section className="panel">
                  <span className="eyebrow">
                    PROGRAM LEADERSHIP
                  </span>

                  <h2>Meet the program team</h2>

                  <p className="muted">
                    Faculty supervisors and student coordinators.
                  </p>

                  <div className="team-grid">
                    {["2025/26", "2024/25"].map(year => {
                      const team = getProgram(route).team[year];
                      if (!team) return null;

                      return (
                        <article className="team-card" key={year}>
                          <span className="year-pill">
                            ACADEMIC YEAR {year}
                          </span>

                          <h3>Program leadership</h3>

                          <h4>Faculty supervisors</h4>

                          {team.supervisors.map(name => (
                            <div className="team-person" key={name}>
                              <span>{name[0]}</span>
                              {name}
                            </div>
                          ))}

                          <h4>Student coordinators</h4>

                          {team.coordinators.map(name => (
                            <div className="team-person" key={name}>
                              <span>{name[0]}</span>
                              {name}
                            </div>
                          ))}
                        </article>
                      );
                    })}
                  </div>

                  {!Object.keys(getProgram(route).team).length && (
                    <p className="muted">
                      Program team details not yet added.
                    </p>
                  )}

                  <p className="disclaimer">
                    All staff names, partners, and descriptions
                    are fictional sample data.
                  </p>
                </section>
              )}

              {detailTab === "Volunteer stories" && (
                <section className="panel">
                  <div className="section-header">
                    <div>
                      <span className="eyebrow">
                        VOLUNTEER EXPERIENCES
                      </span>
                      <h2>Hours & reflections</h2>
                    </div>

                    <button
                      className="primary-button"
                      onClick={() => openForm(null, route)}
                    >
                      <Icon name="plus" size={16}/>
                      Log hours
                    </button>
                  </div>

                  {detailEntries.length ? (
                    <div className="entries-grid">
                      {detailEntries.map(entry => (
                        <EntryCard
                          key={entry.id}
                          entry={entry}
                          onOpenProgram={openProgram}
                          onEdit={openForm}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <h3>No entries yet</h3>
                      <p>
                        Be the first to share your experience.
                      </p>
                    </div>
                  )}
                </section>
              )}
            </>
          ) : page === "Dashboard" ? (

            /* DASHBOARD */
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">
                    YOUR COMMUNITY AT A GLANCE
                  </span>

                  <h1>
                    Make every hour count
                    <span className="blue-dot">.</span>
                  </h1>

                  <p>
                    Discover meaningful opportunities,
                    learn from others, and track the
                    difference you make.
                  </p>
                </div>

                <button
                  className="outline-button"
                  onClick={resetData}
                >
                  <Icon name="reset" size={17}/>
                  Reset example data
                </button>
              </div>

              <section className="welcome-banner">
                <div className="welcome-copy">
                  <span className="welcome-tag">
                    ✦ YOUR IMPACT STARTS HERE
                  </span>

                  <h2>
                    Little actions.
                    <br/>
                    <span>Lasting impact.</span>
                  </h2>

                  <p>
                    Find your place in the community
                    and turn your time into something
                    meaningful.
                  </p>

                  <div className="welcome-buttons">
                    <button
                      className="white-button"
                      onClick={() => navigate("Explore programs")}
                    >
                      Explore programs
                      <Icon name="arrow" size={17}/>
                    </button>

                    <button
                      className="transparent-button"
                      onClick={() => openForm()}
                    >
                      + Log my hours
                    </button>
                  </div>
                </div>

                <div className="hero-visual" aria-hidden="true">
                  <div className="circle-one"/>
                  <div className="circle-two"/>
                  <div className="heart-visual">♥</div>
                  <span className="floating-tag tag-one">
                    🌿 Give back
                  </span>
                  <span className="floating-tag tag-two">
                    ✨ Grow together
                  </span>
                </div>
              </section>

              <div className="stats-grid">
                <StatCard
                  icon="clock"
                  color="blue"
                  label="Total volunteered hours"
                  value={`${sumHours(entries)}h`}
                  subtext="Across all entries"
                />

                <StatCard
                  icon="activity"
                  color="purple"
                  label="Average per entry"
                  value={`${averageHours(entries)}h`}
                  subtext="Typical time commitment"
                />

                <StatCard
                  icon="users"
                  color="green"
                  label="Community entries"
                  value={entries.length}
                  subtext="Experiences shared"
                />

                <StatCard
                  icon="compass"
                  color="orange"
                  label="Active programs"
                  value={activePrograms}
                  subtext="Programs with activity"
                />
              </div>

              <div className="dashboard-grid">

                <section className="panel">
                  <div className="section-header">
                    <div>
                      <span className="eyebrow">
                        UNDERSTAND THE EFFORT
                      </span>
                      <h2>Hours distribution</h2>
                    </div>

                    <span className="subtle-pill">
                      All entries
                    </span>
                  </div>

                  <p className="muted">
                    How many volunteers logged each number
                    of hours (1–8).
                  </p>

                  <div
                    className="chart"
                    role="img"
                    aria-label={distribution.map(item =>
                      `${item.hours} hours: ${item.count} entries`
                    ).join(", ")}
                  >
                    {distribution.map(item => (
                      <div
                        className="chart-column"
                        key={item.hours}
                      >
                        <span>
                          {item.count || ""}
                        </span>

                        <div className="chart-track">
                          <div
                            style={{
                              height: `${item.count / maxCount * 100}%`
                            }}
                          />
                        </div>

                        <strong>{item.hours}h</strong>
                      </div>
                    ))}
                  </div>

                  <div className="chart-caption">
                    <span/>
                    Number of logged entries at each hour level
                  </div>
                </section>

                <section className="panel">
                  <div className="section-header">
                    <div>
                      <span className="eyebrow">
                        QUICK PROGRAM INSIGHTS
                      </span>
                      <h2>Check a program</h2>
                    </div>
                    <Icon name="search"/>
                  </div>

                  <p className="muted">
                    Enter any program code to see
                    its average time commitment.
                  </p>

                  <label className="input-caption" htmlFor="lookup-code">
                    Program code
                  </label>

                  <div className="lookup-input">
                    <input
                      id="lookup-code"
                      value={lookup}
                      onChange={e =>
                        setLookup(e.target.value.toUpperCase())
                      }
                      placeholder="e.g. ENV110"
                    />

                    <button
                      aria-label="Open program details"
                      disabled={!lookup.trim()}
                      onClick={() => openProgram(lookup)}
                    >
                      <Icon name="arrow"/>
                    </button>
                  </div>

                  <p className="lookup-name">
                    {lookupCode
                      ? getProgram(lookupCode).name
                      : "Enter a program code"}
                  </p>

                  <div className="lookup-stats">
                    <div>
                      <strong>
                        {averageHours(lookupEntries)}h
                      </strong>
                      <small>Avg hours</small>
                    </div>

                    <div>
                      <strong>{lookupEntries.length}</strong>
                      <small>Entries</small>
                    </div>

                    <div>
                      <strong>
                        {sumHours(lookupEntries)}h
                      </strong>
                      <small>Total hours</small>
                    </div>
                  </div>

                  <button
                    className="text-link"
                    disabled={!lookup.trim()}
                    onClick={() => openProgram(lookup)}
                  >
                    View program details →
                  </button>
                </section>
              </div>

              <div className="section-header outside">
                <div>
                  <span className="eyebrow">
                    FIND YOUR NEXT OPPORTUNITY
                  </span>
                  <h2>Featured programs</h2>
                </div>

                <button
                  className="text-link"
                  onClick={() => navigate("Explore programs")}
                >
                  View all programs →
                </button>
              </div>

              <div className="featured-grid">
                {["ENV110", "EDU210", "TEC220"].map(code => {
                  const program = PROGRAMS[code];
                  const logs = entries.filter(
                    e => e.programCode === code
                  );

                  return (
                    <button
                      className="featured-card"
                      key={code}
                      onClick={() => openProgram(code)}
                    >
                      <div className="featured-emoji">
                        {program.emoji}
                      </div>

                      <div>
                        <small>
                          {code} · {program.category}
                        </small>

                        <strong>{program.name}</strong>

                        <span>
                          {averageHours(logs)}h average · {logs.length} entries
                        </span>
                      </div>

                      <Icon name="arrow" size={17}/>
                    </button>
                  );
                })}
              </div>

              <div className="section-header outside">
                <div>
                  <span className="eyebrow">
                    LEARN FROM THE COMMUNITY
                  </span>
                  <h2>Recent volunteer stories</h2>
                </div>

                <button
                  className="text-link"
                  onClick={() => navigate("Activity feed")}
                >
                  All activity →
                </button>
              </div>

              <div className="entries-grid">
                {[...entries]
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .slice(0, 3)
                  .map(entry => (
                    <EntryCard
                      key={entry.id}
                      entry={entry}
                      onOpenProgram={openProgram}
                      onEdit={openForm}
                    />
                  ))}
              </div>
            </>
          ) : page === "Explore programs" ? (

            /* PROGRAM EXPLORER */
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">MAKE AN IMPACT</span>
                  <h1>
                    Explore programs
                    <span className="blue-dot">.</span>
                  </h1>

                  <p>
                    Find a cause you care about.
                    Compare time commitments and volunteer stories.
                  </p>
                </div>

                <button
                  className="outline-button"
                  onClick={() => navigate("Activity feed")}
                >
                  View all experiences →
                </button>
              </div>

              <div className="explore-banner">
                <span>🧭</span>
                <div>
                  <strong>Find the right fit for you</strong>
                  <p>
                    Explore community programs and learn
                    what previous volunteers experienced.
                  </p>
                </div>
                <b>{programCodes.length} programs</b>
              </div>

              <div className="section-header outside">
                <div>
                  <span className="eyebrow">
                    AVAILABLE OPPORTUNITIES
                  </span>
                  <h2>Discover where you can help</h2>
                </div>
              </div>

              <div className="program-grid">
                {programCodes.map(code => (
                  <ProgramCard
                    key={code}
                    code={code}
                    entries={entries}
                    mine={myEntries}
                    onOpen={openProgram}
                  />
                ))}
              </div>
            </>
          ) : (

            /* ACTIVITY FEED AND MY LOG */
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">
                    {page === "My log"
                      ? "YOUR CONTRIBUTIONS"
                      : "COMMUNITY VOICES"}
                  </span>

                  <h1>
                    {page === "My log"
                      ? "My volunteering log"
                      : "Activity & reflections"}
                    <span className="blue-dot">.</span>
                  </h1>

                  <p>
                    {page === "My log"
                      ? "Review and edit the hours you have contributed."
                      : "Explore volunteer stories and understand the time and effort behind each program."}
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => openForm()}
                >
                  <Icon name="plus" size={17}/>
                  Log hours
                </button>
              </div>

              <section className="panel">
                <div className="section-header">
                  <div>
                    <span className="eyebrow">
                      ACTIVITY EXPLORER
                    </span>
                    <h2>
                      {page === "My log"
                        ? "Your saved entries"
                        : "Volunteer experiences"}
                    </h2>
                  </div>

                  <span className="subtle-pill">
                    {filteredEntries.length} entries found
                  </span>
                </div>

                <div className="filter-row">
                  <label className="search-box">
                    <Icon name="search"/>
                    <input
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search code, reflection or volunteer..."
                      aria-label="Search entries"
                    />
                  </label>

                  <select
                    value={hoursFilter}
                    onChange={e => setHoursFilter(e.target.value)}
                    aria-label="Filter by hours"
                  >
                    <option value="all">All hours</option>

                    {Array.from({ length: 8 }, (_, index) => (
                      <option
                        key={index}
                        value={index + 1}
                      >
                        {index + 1} {index === 0 ? "hour" : "hours"}
                      </option>
                    ))}
                  </select>

                  {(search || hoursFilter !== "all") && (
                    <button
                      className="clear-button"
                      onClick={() => {
                        setSearch("");
                        setHoursFilter("all");
                      }}
                    >
                      Clear filters
                    </button>
                  )}
                </div>

                {filteredEntries.length ? (
                  <div className="entries-grid">
                    {filteredEntries.map(entry => (
                      <EntryCard
                        key={entry.id}
                        entry={entry}
                        onOpenProgram={openProgram}
                        onEdit={openForm}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <Icon name="search" size={32}/>
                    <h3>No matching entries</h3>
                    <p>
                      Try another search or adjust your hours filter.
                    </p>
                  </div>
                )}
              </section>
            </>
          )}

          <footer className="footer">
            <span>
              © 2026 GoodHours · Built for meaningful impact
            </span>
            <span>
              Demo data only · ACL UI/UX Lab
            </span>
          </footer>
        </main>
      </div>

      {/* LOG AND EDIT DRAWER */}
      {form && (
        <div
          className="modal-overlay"
          onMouseDown={e => {
            if (e.target === e.currentTarget) {
              setForm(null);
            }
          }}
        >
          <aside
            className="form-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="form-title"
          >
            <div className="drawer-top">
              <div className="drawer-icon">
                <Icon
                  name={form.id ? "edit" : "clock"}
                  size={26}
                />
              </div>

              <button
                aria-label="Close form"
                onClick={() => setForm(null)}
              >
                <Icon name="close"/>
              </button>
            </div>

            <span className="eyebrow">
              YOUR CONTRIBUTION
            </span>

            <h2 id="form-title">
              {form.id ? "Edit your hours" : "Log your hours"}
            </h2>

            <p className="drawer-description">
              Every contribution counts. Tell us where you
              volunteered and how your experience went.
            </p>

            <form onSubmit={saveEntry} noValidate>

              <label className="form-field">
                Program code <b>*</b>

                <input
                  autoFocus
                  list="program-list"
                  value={form.programCode}
                  onChange={e => {
                    setForm({
                      ...form,
                      programCode: e.target.value.toUpperCase()
                    });
                    setFormError("");
                  }}
                  placeholder="e.g. TEC220"
                />

                <datalist id="program-list">
                  {programCodes.map(code => (
                    <option
                      key={code}
                      value={code}
                      label={getProgram(code).name}
                    />
                  ))}
                </datalist>

                <small>
                  Choose a program or enter another code.
                </small>
              </label>

              <label className="form-field">
                Hours volunteered <b>*</b>

                <input
                  type="number"
                  min="1"
                  max="8"
                  step="1"
                  value={form.hours}
                  onChange={e => {
                    setForm({
                      ...form,
                      hours: e.target.value
                    });
                    setFormError("");
                  }}
                  placeholder="Enter 1 to 8 hours"
                />

                <small>
                  Whole numbers only, between 1 and 8.
                </small>
              </label>

              <label className="form-field">
                Your reflection <span>(optional)</span>

                <textarea
                  rows="5"
                  value={form.reflection}
                  onChange={e =>
                    setForm({
                      ...form,
                      reflection: e.target.value
                    })
                  }
                  placeholder="What did you do? What should future volunteers know?"
                />

                <small>
                  Share something useful with future volunteers.
                </small>
              </label>

              <div className="form-tip">
                ⓘ You can log one entry per program.
                Your own entries can be edited later.
              </div>

              {formError && (
                <div className="form-error" role="alert">
                  {formError}
                </div>
              )}

              <div className="form-buttons">
                <button
                  className="outline-button"
                  type="button"
                  onClick={() => setForm(null)}
                >
                  Cancel
                </button>

                <button
                  className="primary-button"
                  type="submit"
                >
                  <Icon name="check" size={17}/>
                  {form.id ? "Save changes" : "Save contribution"}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
}
