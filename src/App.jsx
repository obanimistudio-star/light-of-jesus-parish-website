import { useEffect, useState } from "react";
import parishHero from "./assets/parish-original-banner.webp";
import "./ParishHome.css";
import shepherdPortrait from "./assets/shepherd-shina-akomolafe.webp";
import obanimiLogo from "./assets/ObanimiStudio_App_Brand_Logo.png";
import hymns from "./data/hymns";
import bibleLessons2026 from "./data/biblelessons";
import bibleLessons2027, { harvestReadings2027 } from "./data/biblelessons2027";
import choirUpdates from "./data/choirUpdates";
import events from "./data/events";
import programmes from "./data/programmes";

const bibleLessons = [...bibleLessons2026, ...bibleLessons2027];
const lessonYears = [...new Set(bibleLessons.map((lesson) => lesson.year))].sort();

// Add parish-approved content here when the photographs and messages are supplied.
// Gallery entries: { id, src, alt, caption }. Use published image paths, not device-local files.
const parishGallery = [];
const parishWelcomeAddress = [];

// Use the parish's UK calendar date, regardless of the device's time zone.
const getClosestLessonYear = () => {
  const currentYear = new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: "Europe/London" }).format(new Date());
  return lessonYears.includes(currentYear) ? currentYear : lessonYears[lessonYears.length - 1];
};

const getClosestLessonMonth = (year = getClosestLessonYear()) => {
  const now = new Date();
  const currentYear = new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: "Europe/London" }).format(now);
  const monthName = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "Europe/London" }).format(now);
  const availableMonths = [...new Set(bibleLessons.filter((lesson) => lesson.year === year).map((lesson) => lesson.month))];
  if (year === currentYear && availableMonths.includes(monthName)) return monthName;
  return (year > currentYear ? availableMonths[0] : availableMonths[availableMonths.length - 1]) || "All";
};

const parishAddress = "Millennium Hall, Church Street, Purton, Swindon SN5 4DT";
const parishDirections = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(parishAddress);
const parishShare = "https://wa.me/?text=" + encodeURIComponent(
  "Sunday worship at The Light of Jesus Parish, 10:00 a.m. " +
  parishAddress + "\nhttps://church.obanimistudio.com/#this-sunday"
);

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [siteTheme, setSiteTheme] = useState("dark");

  useEffect(() => {
    const sectionId = window.location.hash.replace("#", "");
    if (!sectionId) return;

    const timer = setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        setActiveSection(sectionId === "this-sunday" ? "home" : sectionId);

        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 250);

    return () => clearTimeout(timer);
  }, []);

  // =========================
  // HYMNS
  // =========================
  const [hymnSearch, setHymnSearch] = useState("");
  const [hymnCategory, setHymnCategory] = useState("All");
  const [selectedHymn, setSelectedHymn] = useState(null);
  const [hymnFontSize, setHymnFontSize] = useState(18);
  const [hymnPickerOpen, setHymnPickerOpen] = useState(false);
  const [hymnVisibleCount, setHymnVisibleCount] = useState(40);

  // =========================
  // BIBLE LESSONS
  // =========================
  const [lessonSearch, setLessonSearch] = useState("");
  const [lessonYear, setLessonYear] = useState(getClosestLessonYear);
  const [lessonMonth, setLessonMonth] = useState(() => getClosestLessonMonth());
  const [selectedLesson, setSelectedLesson] = useState(null);

  const meetingLink =
    "https://meet.jit.si/LightOfJesusParishChoir";

  const whatsappLink =
    "https://chat.whatsapp.com/EV7GLtRWqyLHFJuypMmiFQ?mode=gi_t";

  const mensWhatsappLink =
    "https://chat.whatsapp.com/IU5d5Qgm791LRyKDwvNU1a?mode=gi_t";

  const mensMeetingLink =
    "https://meet.jit.si/LightOfJesusParishMensRoom";

  const womensMeetingLink =
    "https://meet.jit.si/LightOfJesusParishWomensRoom";

  const mediaMeetingLink =
    "https://meet.jit.si/LightOfJesusParishMediaRoom";

  const sundaySchoolMeetingLink =
    "https://meet.jit.si/LightOfJesusParishSundaySchoolRoom";

  const colours = {
    purple: "#68449a",
    deepPurple: "#49306f",
    darkPurple: "#2e1d48",
    lavender: "#f5f1fa",
    gold: "#e6b82e",
    softGold: "#fff8df",
    text: "#282330",
    muted: "#716979",
    border: "#e6deed",
    white: "#ffffff",
  };

  // =========================
  // NAVIGATION
  // =========================
  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === "hymns") {
      setHymnPickerOpen(true);
      setSelectedHymn(null);
    }

    if (sectionId === "lessons") {
      setSelectedLesson(null);
      setLessonSearch("");
      setLessonYear(getClosestLessonYear());
      setLessonMonth(getClosestLessonMonth());
    }

    window.history.replaceState(null, "", `#${sectionId}`);

    setTimeout(() => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  };

  // =========================
  // MEETING
  // =========================
  const copyMeetingLink = async () => {
    try {
      await navigator.clipboard.writeText(meetingLink);
      alert("Meeting link copied.");
    } catch {
      alert("Unable to copy the meeting link.");
    }
  };

  const copyRehearsalWebsiteLink = async () => {
    const rehearsalPageLink =
      "https://church.obanimistudio.com/#meeting";

    try {
      await navigator.clipboard.writeText(rehearsalPageLink);
      alert("Choir rehearsal website link copied.");
    } catch {
      alert("Unable to copy the choir rehearsal website link.");
    }
  };

  const copyParishPlatformsLink = async () => {
    const platformsLink =
      "https://church.obanimistudio.com/#platforms";

    try {
      await navigator.clipboard.writeText(platformsLink);
      alert("Parish platforms link copied.");
    } catch {
      alert("Unable to copy the parish platforms link.");
    }
  };

  const copyMensMeetingLink = async () => {
    try {
      await navigator.clipboard.writeText(mensMeetingLink);
      alert("Men's meeting link copied.");
    } catch {
      alert("Unable to copy the men's meeting link.");
    }
  };

  const copyDepartmentMeetingLink = async (link, department) => {
    try {
      await navigator.clipboard.writeText(link);
      alert(`${department} meeting link copied.`);
    } catch {
      alert(`Unable to copy the ${department.toLowerCase()} meeting link.`);
    }
  };

  // =========================
  // HYMN LIBRARY
  // =========================
  const hymnCategories = [
    "All",
    ...new Set(hymns.map((hymn) => hymn.category)),
  ];

  const normalizeHymnSearch = (value) => String(value ?? "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/['’‘]/g, "").replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ").trim();

  const filteredHymns = hymns.filter((hymn) => {
    const search = normalizeHymnSearch(hymnSearch);
    const text = normalizeHymnSearch(`${hymn.title} ${hymn.category} ${hymn.lyrics}`);
    const matchesSearch = /^\d+$/.test(search)
      ? Number(hymn.number) === Number(search)
      : search.split(" ").every((word) => text.includes(word));
    return matchesSearch && (hymnCategory === "All" || hymn.category === hymnCategory);
  });

  const openPreviousHymn = () => {
    if (!selectedHymn) return;

    const currentIndex = hymns.findIndex(
      (hymn) => hymn.number === selectedHymn.number
    );

    if (currentIndex > 0) {
      setSelectedHymn(hymns[currentIndex - 1]);
    }
  };

  const openNextHymn = () => {
    if (!selectedHymn) return;

    const currentIndex = hymns.findIndex(
      (hymn) => hymn.number === selectedHymn.number
    );

    if (
      currentIndex >= 0 &&
      currentIndex < hymns.length - 1
    ) {
      setSelectedHymn(hymns[currentIndex + 1]);
    }
  };

  const getBilingualLyrics = (lyrics = "") => {
    const englishMarker = "English Version";
    const yorubaMarker = "Yoruba Version";

    if (
      lyrics.includes(englishMarker) &&
      lyrics.includes(yorubaMarker)
    ) {
      const afterEnglish =
        lyrics.split(englishMarker)[1];

      const parts =
        afterEnglish.split(yorubaMarker);

      return {
        english: parts[0]?.trim() || "",
        yoruba: parts[1]?.trim() || "",
      };
    }

    return {
      english: lyrics,
      yoruba: "",
    };
  };

  // =========================
  // CCC BIBLE LESSONS
  // =========================
  const yearLessons = bibleLessons.filter((lesson) => lesson.year === lessonYear);
  const lessonMonths = ["All", ...new Set(yearLessons.map((lesson) => lesson.month))];
  const selectedMonthTheme = yearLessons.find((lesson) => lesson.month === lessonMonth)?.monthlyTheme;

  const filteredLessons = yearLessons
    .filter((lesson) => {
      const search =
        lessonSearch.trim().toLowerCase();

      const readingsText = (
        lesson.readings || []
      )
        .map((item) =>
          [
            item.time,
            item.service,
            item.lesson,
            item.scripture,
            item.generalIdea,
          ]
            .filter(Boolean)
            .join(" ")
        )
        .join(" ");

      const searchableText = [
        lesson.displayDate,
        lesson.day,
        lesson.month,
        lesson.year,
        lesson.special,
        lesson.weeklyTheme,
        lesson.monthlyTheme,
        readingsText,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !search ||
        searchableText.includes(search);

      const matchesMonth =
        lessonMonth === "All" ||
        lesson.month === lessonMonth;

      return matchesSearch && matchesMonth;
    })
    .sort((a, b) =>
      String(a.date).localeCompare(String(b.date))
    );

  const groupLessonReadings = (lesson) => {
    const groups = [];

    (lesson.readings || []).forEach((item) => {
      const key = `${item.service || ""}|${
        item.time || ""
      }`;

      let group = groups.find(
        (entry) => entry.key === key
      );

      if (!group) {
        group = {
          key,
          service: item.service || "",
          time: item.time || "",
          generalIdea: item.generalIdea || "",
          readings: [],
        };

        groups.push(group);
      }

      group.readings.push(item);
    });

    return groups;
  };

  // =========================
  // EVENTS
  // =========================
  const getEventDate = (event) =>
    new Date(event.startsAt || `${event.date} ${event.time}`);

  const getEventStatus = (event) => {
    const eventDate = getEventDate(event);
    if (Number.isNaN(eventDate.getTime())) {
      return event.status || "Upcoming";
    }

    const now = new Date();
    if (event.displayUntil && now >= eventDate && now < new Date(event.displayUntil)) {
      return "Current";
    }
    return eventDate < now ? "Completed" : "Upcoming";
  };

  const eventsWithStatus = events.map((event) => ({
    ...event,
    calculatedStatus: getEventStatus(event),
  }));

  const upcomingEvents = eventsWithStatus
    .filter(
      (event) =>
        event.calculatedStatus === "Upcoming" || event.calculatedStatus === "Current"
    )
    .sort(
      (a, b) =>
        getEventDate(a) - getEventDate(b)
    );

  const completedEvents = eventsWithStatus
    .filter(
      (event) =>
        event.calculatedStatus === "Completed"
    )
    .sort(
      (a, b) =>
        getEventDate(b) - getEventDate(a)
    );

  const nextUpcomingEvent =
    upcomingEvents.length > 0
      ? upcomingEvents[0]
      : null;

  // =========================
  // SHARED STYLES
  // =========================
  const buttonStyle = {
    background:
      "linear-gradient(135deg, #68449a 0%, #49306f 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "12px 18px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "14px",
    boxShadow:
      "0 7px 18px rgba(79, 48, 115, 0.18)",
  };

  const secondaryButtonStyle = {
    background: "white",
    color: colours.purple,
    border: `1px solid ${colours.border}`,
    borderRadius: "12px",
    padding: "11px 17px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "14px",
  };

  const sectionTitleStyle = {
    textAlign: "center",
    color: colours.purple,
    fontSize: "clamp(26px, 4vw, 35px)",
    lineHeight: "1.2",
    margin: "0 0 8px",
    fontWeight: "800",
  };

  const programmeCardStyle = {
    maxWidth: "760px",
    margin: "0 auto",
    padding: "26px",
    background: "white",
    border: `1px solid ${colours.border}`,
    borderRadius: "22px",
    boxShadow:
      "0 12px 32px rgba(69, 47, 91, 0.07)",
  };

  const programmeInfoStyle = {
    padding: "14px 16px",
    marginTop: "10px",
    background: colours.lavender,
    borderRadius: "14px",
    lineHeight: "1.6",
  };

  const renderEventFlyer = (event) => {
    if (!event.flyer) return null;
    const flyerUrl = import.meta.env.BASE_URL + event.flyer;
    return (
      <a
        href={flyerUrl}
        className="event-flyer"
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: "block", maxWidth: "480px", margin: "16px auto", textAlign: "center", color: colours.purple, fontWeight: 700 }}
      >
        <img
          src={flyerUrl}
          alt={event.flyerAlt}
          loading="lazy"
          width={event.flyerWidth}
          height={event.flyerHeight}
          style={{ display: "block", width: "100%", height: "auto", borderRadius: "14px", marginBottom: "8px" }}
        />
        <span>Open full-size flyer</span>
      </a>
    );
  };

  const renderEventCard = (event) => {
    const status = event.calculatedStatus;

    return (
      <div
        key={event.id}
        className={`event-card ${
          status === "Completed"
            ? "past-event"
            : ""
        }`}
      >
        <div className="event-card-top">
          <span className="small-badge">
            {event.type}
          </span>

          <span
            className={`status-badge ${
              status !== "Completed"
                ? "upcoming"
                : "completed"
            }`}
          >
            {status === "Upcoming"
              ? "● Upcoming"
              : status === "Current"
                ? "● Current notice"
                : "✓ Completed"}
          </span>
        </div>

        {event.priority === "Important" &&
          status !== "Completed" && (
            <div className="important-event">
              ★ IMPORTANT EVENT
            </div>
          )}

        <h3 className="event-title">
          {event.title}
        </h3>

        <div className="event-information">
          <div className="event-info-box">
            <span className="event-icon">📅</span>
            <div>
              <strong>Date</strong>
              <span>{event.date}</span>
            </div>
          </div>

          <div className="event-info-box">
            <span className="event-icon">🕑</span>
            <div>
              <strong>Time</strong>
              <span>{event.time}</span>
            </div>
          </div>

          <div className="event-info-box">
            <span className="event-icon">📍</span>
            <div>
              <strong>Location</strong>
              <span>{event.location}</span>
            </div>
          </div>
        </div>

        <p className="event-description">
          {event.description}
        </p>

        {renderEventFlyer(event)}

        {(event.hymns?.length > 0 || event.lessons?.length > 0) && (
          <div className="event-service-details">
            {event.hymns?.length > 0 && (
              <div className="event-service-panel">
                <h4>🎼 Hymns</h4>
                {event.hymns.map((hymn) => (
                  <div key={hymn} className="event-service-line">
                    {hymn}
                  </div>
                ))}
              </div>
            )}

            {event.lessons?.length > 0 && (
              <div className="event-service-panel">
                <h4>📖 Lessons</h4>
                {event.lessons.map((lesson) => (
                  <div key={lesson} className="event-service-line">
                    {lesson}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`app theme-${siteTheme}`}>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          overflow-x: hidden;
          background: #f7f4fa;
        }

        button,
        input,
        select {
          font: inherit;
        }

        button {
          transition:
            transform 0.18s ease,
            box-shadow 0.18s ease;
        }

        button:hover {
          transform: translateY(-1px);
        }

        button:active {
          transform: translateY(0);
        }

        .app {
          min-height: 100vh;
          color: #282330;
          font-family:
            "Segoe UI",
            Inter,
            Arial,
            Helvetica,
            sans-serif;
          background:
            radial-gradient(
              circle at top,
              rgba(104, 68, 154, 0.06),
              transparent 30%
            ),
            linear-gradient(
              180deg,
              #faf8fc 0%,
              #f6f2fa 100%
            );
        }

        .top-header {
          position: relative;
          overflow: hidden;
          text-align: center;
          color: white;
          padding: 32px 20px 30px;
          background:
            radial-gradient(
              circle at 15% 10%,
              rgba(230, 184, 46, 0.24),
              transparent 26%
            ),
            radial-gradient(
              circle at 85% 20%,
              rgba(255, 255, 255, 0.08),
              transparent 20%
            ),
            linear-gradient(
              135deg,
              #704ca0 0%,
              #49306f 100%
            );
          box-shadow:
            0 10px 35px
            rgba(57, 32, 83, 0.16);
        }

        .header-logo {
          width: 105px;
          height: 105px;
          object-fit: cover;
          border-radius: 50%;
          border: 4px solid #e6b82e;
          background: white;
          box-shadow:
            0 12px 30px
            rgba(0, 0, 0, 0.22);
        }

        .church-name {
          margin: 16px 0 5px;
          font-size: 18px;
          font-weight: 600;
          letter-spacing: 0.4px;
        }

        .choir-name {
          margin: 0;
          font-size:
            clamp(28px, 5vw, 43px);
          line-height: 1.15;
          font-weight: 800;
        }

        .nav-bar {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
          padding: 12px 15px;
          background:
            rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(14px);
          border-bottom:
            1px solid #ebe4f1;
          box-shadow:
            0 5px 20px
            rgba(63, 44, 79, 0.08);
        }

        .nav-button {
          border: none;
          border-radius: 12px;
          padding: 10px 15px;
          cursor: pointer;
          font-weight: 700;
          font-size: 14px;
          white-space: nowrap;
        }

        .nav-button.active {
          color: white;
          background:
            linear-gradient(
              135deg,
              #68449a,
              #49306f
            );
        }

        .nav-button.inactive {
          color: #604088;
          background: #f7f3fa;
        }

        .main-shell {
          width: min(100%, 1040px);
          margin: 0 auto;
        }

        .section {
          padding: 50px 28px;
          scroll-margin-top: 82px;
        }

        .section + .section {
          border-top: 1px solid #eee7f2;
        }

        .section-intro {
          max-width: 700px;
          margin: 0 auto 27px;
          text-align: center;
          color: #716979;
          line-height: 1.65;
        }

        .small-badge {
          display: inline-block;
          padding: 6px 10px;
          color: #68449a;
          background: #f5f0f9;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 800;
        }

        .modern-input,
        .modern-select {
          width: 100%;
          min-height: 48px;
          padding: 12px 14px;
          color: #282330;
          background: white;
          border: 1px solid #dcd2e6;
          border-radius: 12px;
          outline: none;
          font-size: 15px;
        }

        .search-row {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 10px;
          margin-bottom: 21px;
        }

        .lesson-search-row {
          grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
        }

        .lesson-preview-idea {
          display: block;
          margin-top: 6px;
        }

        .harvest-readings {
          text-align: left;
          margin-bottom: 18px;
        }

        .list-card {
          margin-bottom: 14px;
          padding: 21px;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 18px;
          box-shadow:
            0 8px 24px
            rgba(69, 47, 91, 0.055);
        }

        .hero-panel {
          padding: 38px 32px;
          text-align: center;
          background: white;
          border: 1px solid #e9e1ef;
          border-radius: 28px;
          box-shadow:
            0 18px 45px
            rgba(69, 47, 91, 0.08);
        }

        .hero-kicker {
          display: inline-flex;
          margin-bottom: 17px;
          padding: 7px 13px;
          color: #63418e;
          background: #fff9e8;
          border: 1px solid #efd778;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.9px;
        }

        .home-heading {
          max-width: 760px;
          margin: 0 auto 13px;
          color: #4d326f;
          font-size: clamp(32px, 5.5vw, 49px);
          line-height: 1.08;
        }

        .lead-text {
          max-width: 650px;
          margin: 0 auto;
          color: #716979;
          font-size: 18px;
          line-height: 1.7;
        }

        .next-event-card {
          margin-top: 29px;
          padding: 24px;
          text-align: left;
          border: 1px solid #ead066;
          border-radius: 21px;
          background:
            linear-gradient(
              135deg,
              #fffaf0,
              #fff7df
            );
        }

        .small-overline {
          color: #68449a;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 1.1px;
        }

        .next-event-title {
          margin: 9px 0 17px;
          font-size: 25px;
          color: #282330;
        }

        .next-event-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 11px;
          margin-bottom: 18px;
        }

        .next-info {
          min-height: 78px;
          padding: 14px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.72);
        }

        .next-info strong {
          display: block;
          margin-bottom: 5px;
        }

        .next-info span {
          color: #716979;
        }

        .practice-card {
          margin-top: 21px;
          padding: 24px;
          text-align: center;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 20px;
        }

        .practice-icon {
          font-size: 31px;
        }

        .practice-card h2 {
          margin: 8px 0 5px;
          color: #68449a;
        }

        .practice-card p {
          margin: 0;
          color: #716979;
          font-size: 17px;
        }

        .quick-access {
          margin-top: 31px;
        }

        .quick-access h2 {
          margin-bottom: 6px;
          color: #68449a;
        }

        .quick-access > p {
          margin-top: 0;
          color: #716979;
        }

        .quick-grid {
          display: grid;
          grid-template-columns:
            repeat(4, 1fr);
          gap: 12px;
          margin-top: 18px;
        }

        .quick-card {
          min-height: 94px;
          padding: 16px 9px;
          cursor: pointer;
          color: #68449a;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 17px;
          font-weight: 800;
          box-shadow:
            0 8px 22px
            rgba(69, 47, 91, 0.05);
        }

        .quick-icon {
          display: block;
          margin-bottom: 7px;
          font-size: 23px;
        }

        .choir-rehearsal-card {
          margin: 30px auto 0;
          overflow: hidden;
          position: relative;
          padding: 34px 28px;
          color: #ffffff;
          text-align: center;
          border: 1.5px solid #f2c94c;
          border-radius: 30px;
          background:
            radial-gradient(circle at 88% 84%, rgba(246, 211, 72, .30), transparent 25%),
            radial-gradient(circle at 15% 8%, rgba(255,255,255,.10), transparent 24%),
            linear-gradient(135deg, #0d3b8c 0%, #1c59bf 52%, #246ee3 100%);
          box-shadow: 0 18px 38px rgba(13, 59, 140, .28);
        }

        .choir-rehearsal-card::after {
          content: "♫";
          position: absolute;
          right: 24px;
          bottom: 12px;
          color: rgba(255,255,255,.18);
          font-size: 78px;
          font-weight: 900;
          line-height: 1;
        }

        .choir-rehearsal-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 10px;
          padding: 6px 10px;
          color: #17213b;
          background: #f6d756;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: .4px;
          text-transform: uppercase;
        }

        .choir-rehearsal-card h2 {
          margin: 0 0 7px;
          color: #ffffff;
          font-size: clamp(26px, 4vw, 36px);
        }

        .choir-rehearsal-card p {
          max-width: 700px;
          margin: 0 auto;
          color: #f6f9ff;
          font-size: 17px;
          line-height: 1.65;
        }

        .choir-rehearsal-time {
          display: inline-flex;
          gap: 8px;
          margin-top: 18px;
          padding: 10px 15px;
          color: #10254d;
          background: rgba(255,255,255,.94);
          border-radius: 14px;
          font-size: 17px;
          font-weight: 900;
        }

        .choir-rehearsal-actions {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          margin-top: 22px;
          position: relative;
          z-index: 1;
        }

        .choir-rehearsal-link,
        .choir-rehearsal-copy,
        .choir-platform-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 58px;
          padding: 14px 18px;
          border-radius: 16px;
          font-size: 17px;
          font-weight: 900;
          text-decoration: none;
          cursor: pointer;
        }

        .choir-platform-link {
          color: #1b2744;
          background: linear-gradient(135deg, #f2c94c, #ffd95e);
          border: 1px solid #f2c94c;
          box-shadow: 0 8px 20px rgba(242,201,76,.24);
        }

        .choir-rehearsal-link {
          color: #5a3185;
          background: #ffffff;
          border: 1px solid rgba(255,255,255,.94);
        }

        .choir-rehearsal-copy {
          color: #ffffff;
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.28);
        }

        .choir-rehearsal-link:hover,
        .choir-rehearsal-copy:hover,
        .choir-platform-link:hover {
          transform: translateY(-1px);
        }

        .meeting-hero {
          padding: 35px 28px;
          text-align: center;
          color: white;
          border-radius: 27px;
          background:
            linear-gradient(
              135deg,
              #68449a,
              #49306f
            );
        }

        .meeting-live {
          display: inline-flex;
          padding: 7px 13px;
          color: #f4ce4d;
          background:
            rgba(255, 255, 255, 0.11);
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
        }

        .meeting-hero h2 {
          margin: 17px 0 7px;
        }

        .meeting-time {
          margin-top: 5px;
          opacity: 0.84;
        }

        .action-row {
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 22px;
        }

        .meeting-button-gold,
        .meeting-button-light {
          border: none;
          border-radius: 12px;
          padding: 12px 17px;
          cursor: pointer;
          font-weight: 800;
        }

        .meeting-button-gold {
          color: #312500;
          background: #e6b82e;
        }

        .meeting-button-light {
          color: #5c3b83;
          background: white;
        }

        .tips-heading {
          margin: 26px 0 15px;
          text-align: center;
          color: #68449a;
        }

        .tips-grid {
          display: grid;
          grid-template-columns:
            repeat(2, 1fr);
          gap: 12px;
        }

        .tip-card {
          padding: 15px;
          color: #554d5e;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 15px;
        }

        .tip-card.full {
          grid-column: 1 / -1;
        }

        .hymn-list-number {
          color: #68449a;
          font-weight: 900;
        }

        .hymn-list-title {
          margin: 8px 0 6px;
          font-size: 21px;
        }

        .hymn-list-category {
          color: #716979;
        }

        .hymn-reader,
        .lesson-detail {
          padding: 25px;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 24px;
        }

        .reader-toolbar {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .font-controls {
          display: flex;
          gap: 7px;
        }

        .hymn-title-area {
          margin: 27px 0 28px;
          text-align: center;
        }

        .hymn-number {
          color: #68449a;
        }

        .bilingual-grid {
          display: grid;
          grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1fr);
          border-top: 1px solid #ece5f1;
          border-bottom: 1px solid #ece5f1;
        }

        .language-column {
          min-width: 0;
          padding: 25px 27px 29px;
        }

        .language-column:first-child {
          border-right: 1px solid #ded4e7;
        }

        .language-heading {
          color: #59377f;
          border-bottom: 2px solid #68449a;
          padding-bottom: 11px;
        }

        .lyrics-text {
          white-space: pre-line;
          overflow-wrap: break-word;
          line-height: 1.9;
        }

        .reader-nav {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-top: 23px;
        }

        .lesson-summary {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .lesson-date {
          color: #332d38;
        }

        .lesson-special {
          display: inline-block;
          padding: 6px 10px;
          color: #78530d;
          background: #fff6d5;
          border: 1px solid #efd778;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
        }

        .lesson-preview {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin: 14px 0 18px;
        }

        .lesson-preview-box {
          padding: 14px;
          background: #faf8fc;
          border: 1px solid #e6deed;
          border-radius: 14px;
        }

        .lesson-preview-box strong {
          display: block;
          margin-bottom: 6px;
          color: #68449a;
        }

        .lesson-detail-header {
          margin-top: 24px;
          padding: 24px 18px;
          text-align: center;
          background: #f8f3fc;
          border-radius: 19px;
        }

        .service-group {
          margin-top: 17px;
          overflow: hidden;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 18px;
        }

        .service-heading {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 14px 17px;
          color: white;
          background:
            linear-gradient(
              135deg,
              #68449a,
              #49306f
            );
          font-weight: 800;
        }

        .service-reading {
          display: grid;
          grid-template-columns: 125px 1fr;
          gap: 14px;
          padding: 17px;
          border-top: 1px solid #eee7f2;
        }

        .service-reading-label {
          color: #68449a;
          font-weight: 900;
        }

        .service-reading-scripture {
          font-size: 18px;
          font-weight: 700;
        }

        .event-card {
          margin-bottom: 16px;
          padding: 22px;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 20px;
        }

        .event-card.past-event {
          opacity: 0.84;
        }

        .event-card-top {
          display: flex;
          justify-content: space-between;
          gap: 9px;
        }

        .status-badge {
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 800;
        }

        .status-badge.upcoming {
          color: #5c3c83;
          background: #efe8f7;
        }

        .status-badge.completed {
          color: #666;
          background: #ececec;
        }

        .important-event {
          margin: 13px 0 5px;
          color: #68449a;
          font-weight: 900;
        }

        .event-information {
          display: grid;
          grid-template-columns:
            repeat(3, 1fr);
          gap: 10px;
        }

        .event-info-box {
          display: flex;
          gap: 9px;
          padding: 13px;
          background: #faf8fc;
          border-radius: 14px;
        }

        .event-info-box strong {
          display: block;
        }

        .event-description {
          color: #716979;
          line-height: 1.7;
        }

        .past-events {
          margin-top: 38px;
          padding-top: 30px;
          border-top: 1px solid #e6deed;
        }

        .announcement-grid {
          display: grid;
          grid-template-columns:
            repeat(2, 1fr);
          gap: 15px;
        }

        .announcement-card {
          padding: 21px;
          color: #282330;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 19px;
        }

        .announcement-card h3,
        .announcement-card p,
        .announcement-card .announcement-top {
          color: #282330;
        }

        .announcement-card.important {
          color: #2b2205;
          background: #fff4bf;
          border: 1.5px solid #d8a900;
          box-shadow: 0 8px 24px rgba(216, 169, 0, 0.16);
        }

        .announcement-card.important h3,
        .announcement-card.important p,
        .announcement-card.important .announcement-top {
          color: #2b2205;
        }

        .announcement-top {
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }

        .notice-card {
          padding: 30px;
          text-align: center;
          background: #f3edf8;
          border-radius: 21px;
        }

        .weekly-verse {
          padding: 31px;
          text-align: center;
          color: white;
          border-radius: 24px;
          background:
            linear-gradient(
              135deg,
              #68449a,
              #49306f
            );
        }

        .weekly-verse h2 {
          color: #f2cd49;
        }

        .programme-empty {
          color: #8a8190;
          font-style: italic;
        }

        .footer {
          padding: 37px 20px 35px;
          text-align: center;
          color: white;
          background: #17131d;
        }

        .footer-logo {
          width: 88px;
          height: 88px;
          margin-top: 21px;
          object-fit: cover;
          border-radius: 17px;
        }

        .footer-credit {
          margin-top: 13px;
          color: #e6b82e;
          font-weight: 800;
        }

        .footer-tagline {
          margin-top: 6px;
          color: #aaa2b2;
          font-size: 13px;
        }

        .parish-visual-header {
          width: 100%;
          background: #25104f;
          border-bottom: 4px solid #d7a72a;
          overflow: hidden;
        }

        .parish-hero-image {
          display: block;
          width: 100%;
          height: auto;
          max-height: 390px;
          object-fit: cover;
          object-position: center;
        }

        .shepherd-strip {
          width: min(94%, 1060px);
          margin: 18px auto 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
          padding: 15px 22px;
          color: #28144d;
          background: linear-gradient(135deg, #ffffff, #fbf8ff);
          border: 1px solid #e5dced;
          border-radius: 24px;
          box-shadow: 0 8px 24px rgba(55, 32, 87, 0.08);
        }

        .shepherd-icon {
          font-size: 34px;
        }

        .shepherd-copy {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
          font-size: 16px;
        }

        .shepherd-copy strong {
          color: #b87b10;
          font-size: 18px;
        }

        .shepherd-phone {
          color: #3f2372;
          text-decoration: none;
          font-weight: 800;
        }

        .nav-bar {
          position: relative;
          top: auto;
          z-index: 20;
          display: grid;
          grid-template-columns: repeat(5, minmax(120px, 1fr));
          width: min(94%, 1120px);
          margin: 18px auto 8px;
          gap: 14px;
          padding: 0;
          background: transparent;
          border: 0;
          box-shadow: none;
          backdrop-filter: none;
        }

        .nav-button {
          min-height: 126px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 18px 10px;
          color: #2e135f;
          background: linear-gradient(180deg, #ffffff, #fcfbfe);
          border: 1px solid #e6e0ed;
          border-radius: 22px;
          box-shadow: 0 8px 24px rgba(54, 30, 90, 0.08);
          font-size: 16px;
          font-weight: 800;
        }

        .nav-button.active {
          color: white;
          background: linear-gradient(145deg, #7338c7, #3d126f);
          box-shadow: 0 11px 25px rgba(78, 35, 126, 0.25);
        }

        .nav-button.inactive {
          color: #2e135f;
          background: linear-gradient(180deg, #ffffff, #fcfbfe);
        }

        .nav-icon {
          display: block;
          font-size: 32px;
          line-height: 1;
        }

        .parish-welcome {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 22px;
          align-items: center;
          padding: 27px;
          background: linear-gradient(135deg, #ffffff, #fcf9ff);
          border: 1px solid #e6deed;
          border-radius: 25px;
          box-shadow: 0 10px 28px rgba(69, 47, 91, 0.06);
        }

        .parish-welcome h1 {
          margin: 0 0 8px;
          color: #3f1d73;
          font-size: clamp(27px, 4vw, 39px);
          line-height: 1.15;
        }

        .parish-welcome p {
          margin: 0;
          color: #5f5668;
          line-height: 1.7;
          font-size: 17px;
        }

        .parish-verse {
          padding-left: 22px;
          border-left: 1px solid #d8ad42;
          color: #472477;
          font-style: italic;
          line-height: 1.65;
          text-align: center;
        }

        .parish-verse strong {
          display: block;
          margin-top: 8px;
          font-style: normal;
        }

        .programme-placeholder-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .programme-placeholder-card {
          padding: 24px;
          background: white;
          border: 1px solid #e6deed;
          border-radius: 20px;
          box-shadow: 0 10px 28px rgba(69, 47, 91, 0.06);
        }

        .programme-placeholder-card h3 {
          margin: 8px 0;
          color: #5b3384;
        }

        .programme-placeholder-card p {
          color: #6f6678;
          line-height: 1.65;
        }

        .footer {
          color: #2d155d;
          background: linear-gradient(135deg, #f3eafd, #fbf8ff);
          border-top: 1px solid #dfd2ea;
        }

        .footer::before {
          background: #d5a629;
        }

        .footer-church {
          color: #28144d;
        }

        .footer-choir {
          color: #5f536b;
        }

        .footer-contact {
          max-width: 760px;
          margin: 16px auto 0;
          color: #4f4160;
          line-height: 1.7;
        }

        .footer-contact a {
          color: #3d1e6f;
          font-weight: 800;
          text-decoration: none;
        }

        .footer-credit {
          color: #4f257d;
        }

        .footer-tagline {
          color: #71627f;
        }

        @media (max-width: 800px) {
          .nav-bar {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 10px;
          }

          .nav-button {
            min-height: 105px;
          }

          .parish-welcome {
            grid-template-columns: 1fr;
          }

          .parish-verse {
            padding: 18px 0 0;
            border-left: 0;
            border-top: 1px solid #d8ad42;
          }

          .programme-placeholder-grid {
            grid-template-columns: 1fr;
          }

          .section {
            padding: 42px 18px;
          }

          .quick-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .next-event-grid,
          .event-information,
          .search-row,
          .tips-grid,
          .announcement-grid {
            grid-template-columns: 1fr;
          }
        }


        /* =========================
           APPEARANCE THEMES
           ========================= */
        .theme-settings {
          position: sticky;
          top: 0;
          z-index: 110;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          padding: 9px 14px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(8, 16, 28, 0.94);
          backdrop-filter: blur(14px);
        }

        .theme-label {
          margin-right: 3px;
          color: #d8e2ef;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .35px;
          text-transform: uppercase;
        }

        .theme-button {
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 999px;
          padding: 7px 11px;
          cursor: pointer;
          color: #dbe7f4;
          background: rgba(255,255,255,0.06);
          font-size: 12px;
          font-weight: 800;
        }

        .theme-button.selected {
          color: #101827;
          background: #f2c94c;
          border-color: #f2c94c;
          box-shadow: 0 0 0 3px rgba(242,201,76,.13);
        }

        .theme-dark {
          color: #eef5ff;
          background:
            radial-gradient(circle at 15% 0%, rgba(29,95,209,.15), transparent 28%),
            radial-gradient(circle at 85% 8%, rgba(242,201,76,.08), transparent 22%),
            linear-gradient(180deg, #07111f 0%, #0b1626 100%);
        }

        .theme-dark body {
          background: #07111f;
        }

        .theme-dark .nav-bar {
          background: rgba(9, 18, 31, 0.94);
          border-bottom-color: rgba(255,255,255,.08);
        }

        .theme-dark .nav-button.inactive {
          color: #d7e5f5;
          background: rgba(255,255,255,.06);
        }

        .theme-dark .hero-panel,
        .theme-dark .practice-card,
        .theme-dark .list-card,
        .theme-dark .hymn-reader,
        .theme-dark .lesson-detail,
        .theme-dark .tip-card,
        .theme-dark .programme-placeholder-card {
          color: #eef5ff;
          background: rgba(16, 26, 43, .92);
          border-color: rgba(255,255,255,.09);
        }

        .theme-dark .quick-access h2,
        .theme-dark .practice-card h2,
        .theme-dark .tips-heading {
          color: #f0ca4f;
        }

        .theme-dark .quick-access > p,
        .theme-dark .practice-card p,
        .theme-dark .section-intro,
        .theme-dark .hymn-list-category {
          color: #b9c7d8;
        }

        .theme-bright {
          color: #282330;
          background:
            radial-gradient(circle at top, rgba(230,184,46,.12), transparent 28%),
            linear-gradient(180deg, #fffdf7 0%, #f6f8ff 100%);
        }

        .theme-bright .theme-settings {
          background: rgba(255,255,255,.96);
          border-bottom-color: #e5e8ef;
        }

        .theme-bright .theme-label {
          color: #5b6575;
        }

        .theme-bright .theme-button {
          color: #445064;
          background: #f4f6fa;
          border-color: #dfe4ec;
        }

        .theme-bright .theme-button.selected {
          color: #2d2504;
          background: #f2c94c;
          border-color: #dfb532;
        }

        .theme-cool {
          color: #eaf8ff;
          background:
            radial-gradient(circle at 20% 0%, rgba(20,184,166,.18), transparent 28%),
            radial-gradient(circle at 90% 12%, rgba(59,130,246,.16), transparent 24%),
            linear-gradient(180deg, #071923 0%, #092438 100%);
        }

        .theme-cool .theme-settings {
          background: rgba(5, 25, 36, .95);
        }

        .theme-cool .nav-bar {
          background: rgba(7, 31, 45, .94);
          border-bottom-color: rgba(255,255,255,.08);
        }

        .theme-cool .nav-button.inactive {
          color: #cdeff5;
          background: rgba(255,255,255,.06);
        }

        .theme-cool .hero-panel,
        .theme-cool .practice-card,
        .theme-cool .list-card,
        .theme-cool .hymn-reader,
        .theme-cool .lesson-detail,
        .theme-cool .tip-card,
        .theme-cool .programme-placeholder-card {
          color: #eaf8ff;
          background: rgba(8, 38, 53, .91);
          border-color: rgba(109,220,224,.13);
        }

        .theme-cool .section-intro,
        .theme-cool .quick-access > p,
        .theme-cool .practice-card p {
          color: #b7dbe2;
        }

        /* =========================
           DARK / COOL READABILITY FIX
           Keep light information cards light, with strong dark text.
           ========================= */
        .event-service-details {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 14px;
          margin-top: 16px;
        }

        .event-service-panel {
          padding: 16px;
          color: #282330;
          background: #fffaf0;
          border: 1px solid #ead69a;
          border-radius: 16px;
        }

        .event-service-panel h4 {
          margin: 0 0 10px;
          color: #49306f;
          font-size: 17px;
        }

        .event-service-line {
          padding: 5px 0;
          line-height: 1.45;
          border-bottom: 1px solid rgba(73,48,111,.08);
        }

        .event-service-line:last-child {
          border-bottom: 0;
        }

        @media (max-width: 700px) {
          .event-service-details {
            grid-template-columns: 1fr;
          }
        }

        .theme-dark .programme-card,
        .theme-cool .programme-card,
        .theme-dark .event-card,
        .theme-cool .event-card,
        .theme-dark .next-event-card,
        .theme-cool .next-event-card,
        .theme-dark .lesson-detail,
        .theme-cool .lesson-detail,
        .theme-dark .service-group,
        .theme-cool .service-group,
        .theme-dark .lesson-preview-box,
        .theme-cool .lesson-preview-box,
        .theme-dark .lesson-detail-header,
        .theme-cool .lesson-detail-header,
        .theme-dark .notice-card,
        .theme-cool .notice-card,
        .theme-dark .announcement-card,
        .theme-cool .announcement-card,
        .theme-dark .programme-placeholder-card,
        .theme-cool .programme-placeholder-card,
        .theme-dark .list-card,
        .theme-cool .list-card,
        .theme-dark .hymn-reader,
        .theme-cool .hymn-reader,
        .theme-dark .tip-card,
        .theme-cool .tip-card,
        .theme-dark .practice-card,
        .theme-cool .practice-card,
        .theme-dark .parish-welcome,
        .theme-cool .parish-welcome {
          color: #282330 !important;
          background: #ffffff !important;
          border-color: #e6deed !important;
        }

        .theme-dark .programme-info,
        .theme-cool .programme-info,
        .theme-dark .event-info-box,
        .theme-cool .event-info-box,
        .theme-dark .next-info,
        .theme-cool .next-info,
        .theme-dark .service-reading,
        .theme-cool .service-reading,
        .theme-dark .lesson-preview-box,
        .theme-cool .lesson-preview-box,
        .theme-dark .lesson-detail-header,
        .theme-cool .lesson-detail-header {
          color: #282330 !important;
          background: #f6f2fa !important;
        }

        .theme-dark .programme-card h2,
        .theme-cool .programme-card h2,
        .theme-dark .programme-card h3,
        .theme-cool .programme-card h3,
        .theme-dark .programme-card p,
        .theme-cool .programme-card p,
        .theme-dark .programme-card strong,
        .theme-cool .programme-card strong,
        .theme-dark .programme-card .programme-info,
        .theme-cool .programme-card .programme-info,
        .theme-dark .programme-card .programme-info div,
        .theme-cool .programme-card .programme-info div,
        .theme-dark .event-card,
        .theme-cool .event-card,
        .theme-dark .event-card h3,
        .theme-cool .event-card h3,
        .theme-dark .event-card p,
        .theme-cool .event-card p,
        .theme-dark .event-card strong,
        .theme-cool .event-card strong,
        .theme-dark .event-card span:not(.status-badge):not(.small-badge),
        .theme-cool .event-card span:not(.status-badge):not(.small-badge),
        .theme-dark .next-event-card,
        .theme-cool .next-event-card,
        .theme-dark .next-event-card h2,
        .theme-cool .next-event-card h2,
        .theme-dark .next-event-card p,
        .theme-cool .next-event-card p,
        .theme-dark .next-info,
        .theme-cool .next-info,
        .theme-dark .next-info span,
        .theme-cool .next-info span,
        .theme-dark .lesson-detail,
        .theme-cool .lesson-detail,
        .theme-dark .lesson-detail h2,
        .theme-cool .lesson-detail h2,
        .theme-dark .lesson-detail h3,
        .theme-cool .lesson-detail h3,
        .theme-dark .lesson-detail p,
        .theme-cool .lesson-detail p,
        .theme-dark .service-reading,
        .theme-cool .service-reading,
        .theme-dark .service-reading-scripture,
        .theme-cool .service-reading-scripture,
        .theme-dark .lesson-preview-box,
        .theme-cool .lesson-preview-box,
        .theme-dark .lesson-preview-box span,
        .theme-cool .lesson-preview-box span,
        .theme-dark .notice-card,
        .theme-cool .notice-card,
        .theme-dark .notice-card h2,
        .theme-cool .notice-card h2,
        .theme-dark .notice-card p,
        .theme-cool .notice-card p,
        .theme-dark .programme-placeholder-card h3,
        .theme-cool .programme-placeholder-card h3,
        .theme-dark .programme-placeholder-card p,
        .theme-cool .programme-placeholder-card p,
        .theme-dark .list-card,
        .theme-cool .list-card,
        .theme-dark .list-card h3,
        .theme-cool .list-card h3,
        .theme-dark .list-card p,
        .theme-cool .list-card p,
        .theme-dark .hymn-reader,
        .theme-cool .hymn-reader,
        .theme-dark .tip-card,
        .theme-cool .tip-card,
        .theme-dark .practice-card,
        .theme-cool .practice-card,
        .theme-dark .practice-card p,
        .theme-cool .practice-card p,
        .theme-dark .parish-welcome,
        .theme-cool .parish-welcome,
        .theme-dark .parish-welcome p,
        .theme-cool .parish-welcome p {
          color: #282330 !important;
          opacity: 1 !important;
        }

        .theme-dark .programme-info strong,
        .theme-cool .programme-info strong,
        .theme-dark .event-info-box strong,
        .theme-cool .event-info-box strong,
        .theme-dark .service-reading-label,
        .theme-cool .service-reading-label,
        .theme-dark .lesson-preview-box strong,
        .theme-cool .lesson-preview-box strong {
          color: #5b3384 !important;
        }

        .theme-dark .announcement-card.important,
        .theme-cool .announcement-card.important {
          color: #2b2205 !important;
          background: #fff4bf !important;
          border-color: #d8a900 !important;
        }

        .theme-dark .announcement-card.important h3,
        .theme-dark .announcement-card.important p,
        .theme-dark .announcement-card.important .announcement-top,
        .theme-cool .announcement-card.important h3,
        .theme-cool .announcement-card.important p,
        .theme-cool .announcement-card.important .announcement-top {
          color: #2b2205 !important;
        }

        .theme-dark .service-heading,
        .theme-cool .service-heading {
          color: #ffffff !important;
        }

        /* =========================
           DEPARTMENT COLOUR IDENTITY
           ========================= */
        .quick-card {
          overflow: hidden;
          position: relative;
        }

        .quick-card.quick-choir,
        .quick-card.quick-bible,
        .quick-card.quick-mens,
        .quick-card.quick-womens,
        .quick-card.quick-sunday,
        .quick-card.quick-media {
          color: white;
          border-width: 1px;
          border-style: solid;
          box-shadow: 0 12px 27px rgba(0,0,0,.16);
        }

        .quick-choir {
          background: linear-gradient(135deg, #0d3b8c 0%, #1d5fd1 74%, #f2c94c 75%, #f7da69 100%) !important;
          border-color: #f2c94c !important;
        }

        .quick-bible {
          background: linear-gradient(135deg, #4b1489, #7c3aed) !important;
          border-color: #a78bfa !important;
        }

        .quick-mens {
          background: linear-gradient(135deg, #0f5f2f, #17803d) !important;
          border-color: #4ade80 !important;
        }

        .quick-womens {
          background: linear-gradient(135deg, #7d163d, #b11f5c) !important;
          border-color: #fb7185 !important;
        }

        .quick-sunday {
          background: linear-gradient(135deg, #b45309, #ea7a11) !important;
          border-color: #fbbf24 !important;
        }

        .quick-media {
          background: linear-gradient(135deg, #0f766e, #0891b2) !important;
          border-color: #5eead4 !important;
        }

        .quick-card.quick-choir .quick-icon,
        .quick-card.quick-bible .quick-icon,
        .quick-card.quick-mens .quick-icon,
        .quick-card.quick-womens .quick-icon,
        .quick-card.quick-sunday .quick-icon,
        .quick-card.quick-media .quick-icon {
          width: 46px;
          height: 46px;
          margin: 0 auto 8px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(255,255,255,.14);
        }

        .quick-card.quick-choir .quick-icon {
          color: #f8d84f;
          background: rgba(242,201,76,.18);
        }

        .department-section {
          position: relative;
        }

        .department-section::before {
          content: "";
          position: absolute;
          top: 24px;
          left: 28px;
          right: 28px;
          height: 4px;
          border-radius: 999px;
          opacity: .9;
        }

        .choir-section::before { background: linear-gradient(90deg,#1d5fd1,#f2c94c); }
        .bible-section::before { background: linear-gradient(90deg,#4b1489,#a78bfa); }
        .mens-section::before { background: linear-gradient(90deg,#0f5f2f,#4ade80); }
        .womens-section::before { background: linear-gradient(90deg,#7d163d,#fb7185); }
        .sunday-section::before { background: linear-gradient(90deg,#b45309,#fbbf24); }
        .media-section::before { background: linear-gradient(90deg,#0f766e,#22d3ee); }

        .choir-meeting-hero {
          background: linear-gradient(135deg,#0d3b8c 0%,#1d5fd1 72%,#e7b92f 100%);
        }

        .bible-section > h2 { color: #7c3aed !important; }
        .mens-section > h2 { color: #17803d !important; }
        .womens-section > h2 { color: #b11f5c !important; }
        .sunday-section > h2 { color: #d8660d !important; }
        .media-section > h2 { color: #0f8a91 !important; }

        .sunday-meeting-hero {
          background: linear-gradient(135deg,#a84706,#e97812);
        }

        .mens-meeting-hero {
          background: linear-gradient(135deg,#0b4d26,#18753a);
        }

        .womens-meeting-hero {
          background: linear-gradient(135deg,#731332,#ad2458);
        }

        .media-meeting-hero {
          background: linear-gradient(135deg,#0b625d,#087d99);
        }

        /* Top navigation mirrors the Quick Access colour identity */
        .nav-button {
          min-width: 112px;
          min-height: 72px;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          border: 1px solid rgba(255,255,255,.16);
          box-shadow: 0 8px 20px rgba(0,0,0,.12);
        }

        .nav-button .nav-icon {
          font-size: 22px;
          line-height: 1;
        }

        .nav-meeting,
        .nav-bible-class,
        .nav-mens-vigil,
        .nav-womens-group,
        .nav-sunday-school,
        .nav-media {
          color: #ffffff !important;
        }

        .nav-meeting {
          background: linear-gradient(135deg, #0d3b8c 0%, #1d5fd1 74%, #f2c94c 75%, #f7da69 100%) !important;
          border-color: #f2c94c !important;
        }

        .nav-bible-class {
          background: linear-gradient(135deg, #4b1489, #7c3aed) !important;
          border-color: #a78bfa !important;
        }

        .nav-mens-vigil {
          background: linear-gradient(135deg, #0f5f2f, #17803d) !important;
          border-color: #4ade80 !important;
        }

        .nav-womens-group {
          background: linear-gradient(135deg, #7d163d, #b11f5c) !important;
          border-color: #fb7185 !important;
        }

        .nav-sunday-school {
          background: linear-gradient(135deg, #b45309, #ea7a11) !important;
          border-color: #fbbf24 !important;
        }

        .nav-media {
          background: linear-gradient(135deg, #0f766e, #0891b2) !important;
          border-color: #5eead4 !important;
        }

        .nav-home,
        .nav-hymns,
        .nav-lessons,
        .nav-events {
          color: #5b4673;
          background: rgba(255,255,255,.92) !important;
          border-color: rgba(104,68,154,.18) !important;
        }

        .theme-dark .nav-home,
        .theme-dark .nav-hymns,
        .theme-dark .nav-lessons,
        .theme-dark .nav-events,
        .theme-cool .nav-home,
        .theme-cool .nav-hymns,
        .theme-cool .nav-lessons,
        .theme-cool .nav-events {
          color: #eef6ff;
          background: rgba(255,255,255,.07) !important;
          border-color: rgba(255,255,255,.16) !important;
        }

        .nav-button.active {
          transform: translateY(-2px);
          box-shadow:
            0 0 0 2px rgba(255,255,255,.8),
            0 12px 28px rgba(0,0,0,.24);
        }

        .nav-meeting.active {
          box-shadow:
            0 0 0 2px #f2c94c,
            0 12px 28px rgba(13,59,140,.34);
        }

        @media (max-width: 560px) {
          .theme-settings {
            justify-content: flex-start;
            overflow-x: auto;
            flex-wrap: nowrap;
          }

          .theme-label {
            display: none;
          }

          .top-header {
            padding: 25px 14px 24px;
          }

          .header-logo {
            width: 90px;
            height: 90px;
          }

          .nav-bar {
            justify-content: flex-start;
            flex-wrap: nowrap;
            overflow-x: auto;
            padding: 10px;
          }

          .nav-button {
            flex: 0 0 auto;
            padding: 9px 12px;
            font-size: 13px;
          }

          .section {
            padding: 36px 14px;
          }

          .hero-panel {
            padding: 27px 16px;
          }

          .home-heading {
            font-size: 31px;
          }

          .lead-text {
            font-size: 16px;
          }

          .action-row {
            flex-direction: column;
          }

          .meeting-button-gold,
          .meeting-button-light {
            width: 100%;
          }

          .hymn-reader {
            padding: 17px 12px;
          }

          .bilingual-grid {
            grid-template-columns:
              minmax(0, 1fr)
              minmax(0, 1fr);
          }

          .language-column {
            padding: 18px 9px 23px;
          }

          .lyrics-text {
          }

          .lesson-preview {
            grid-template-columns: 1fr;
          }

          .service-reading {
            grid-template-columns: 1fr;
          }
        }
        .parish-content-card {
          background: #fff;
          color: #282330;
          border: 1px solid #e6deed;
          border-radius: 25px;
          padding: clamp(22px, 4vw, 36px);
          box-shadow: 0 10px 28px rgba(69, 47, 91, .06);
          text-align: left;
          overflow-wrap: anywhere;
        }
        .parish-content-card .small-overline { color: #79591b; }
        .parish-content-card h2 { color: #3f1d73; margin: 12px 0 16px; }
        .parish-content-card h3 { color: #3f1d73; }
        .parish-content-card p { color: #51485d; line-height: 1.75; }
        .parish-content-pending { padding: 18px; background: #f8f5fc; border-radius: 14px; }
        .parish-content-intro { margin-bottom: 24px; }
        .parish-message-copy p + p { margin-top: 16px; }
        .parish-message-copy + .parish-message-copy { margin-top: 24px; }
        .shepherd-welcome { margin: clamp(24px, 4vw, 48px) auto 36px; text-align: center; }
        .shepherd-welcome-portrait { width: min(100%, 600px); margin: 0 auto 20px; }
        .shepherd-welcome-portrait img {
          display: block;
          width: 100%;
          height: auto;
          border-radius: 22px;
          mask-image: radial-gradient(ellipse farthest-corner, #000 72%, transparent 100%);
        }
        .shepherd-welcome-portrait figcaption { margin-top: 16px; line-height: 1.7; }
        .shepherd-welcome-message { max-width: 740px; margin: 0 auto; line-height: 1.8; white-space: pre-line; }
        .shepherd-welcome-message p + p { margin-top: 16px; }
        .parish-gallery-empty { text-align: center; padding: 28px 18px; border: 1px dashed #c9badb; border-radius: 18px; background: #f8f5fc; }
        .parish-gallery-empty > span { display: block; font-size: 40px; margin-bottom: 16px; }
        .parish-gallery-empty h3 { margin-bottom: 12px; }
        .parish-photo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 22px; }
        .parish-photo-grid figure { margin: 0; }
        .parish-photo-grid img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 16px; }
        .parish-photo-grid figcaption { margin-top: 10px; line-height: 1.6; }
        .parish-photo-grid a:focus-visible { outline: 3px solid #68449a; outline-offset: 5px; border-radius: 16px; }
      `}</style>

      <header className="parish-visual-header">
        <img
          src={parishHero}
          alt="Celestial Church of Christ — The Light of Jesus Parish, Purton, Swindon"
          className="parish-hero-image"
          width="1672"
          height="390"
          fetchPriority="high"
        />
      </header>

      <div className="shepherd-strip">
        <span className="shepherd-icon" aria-hidden="true">♰</span>
        <div className="shepherd-copy">
          <span>Shepherd in Charge:</span>
          <strong>VSE Shina Akomolafe</strong>
          <a className="shepherd-phone" href="tel:+447414105000">
            ☎ +44 7414 105000
          </a>
        </div>
      </div>

      <div className="theme-settings" aria-label="Website appearance">
        <span className="theme-label">Appearance</span>
        {[
          ["dark", "🌙", "Dark"],
          ["bright", "☀️", "Bright"],
          ["cool", "❄️", "Cool"],
        ].map(([theme, icon, label]) => (
          <button
            key={theme}
            type="button"
            className={`theme-button ${siteTheme === theme ? "selected" : ""}`}
            onClick={() => setSiteTheme(theme)}
            aria-pressed={siteTheme === theme}
          >
            <span aria-hidden="true">{icon}</span> {label}
          </button>
        ))}
      </div>

      <nav className="nav-bar">
        {[
          ["home", "🏠", "Home"],
          ["gallery", "🖼️", "Gallery"],
          ["meeting", "🎤", "Choir"],
          ["hymns", "🎼", "Hymns"],
          ["lessons", "📖", "Bible Lessons"],
          ["events", "📅", "Events"],
          ["archive", "🗂️", "Archive"],
          ["bible-class", "📚", "Bible Class"],
          ["sunday-school", "🧒🏾", "Sunday School"],
          ["mens-vigil", "🌙", "Men's Vigil"],
          ["womens-group", "👩🏾‍🤝‍👩🏾", "Women's Group"],
          ["media", "🎬", "Media"],
        ].map(([id, icon, label]) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`nav-button nav-${id} ${
              activeSection === id
                ? "active"
                : "inactive"
            }`}
          >
            <span className="nav-icon" aria-hidden="true">{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <main className="main-shell">
        <section id="home" className="section">
          <div className="hero-panel">
            <section className="parish-sunday" id="this-sunday" aria-labelledby="sunday-title">
              <h2 id="sunday-title">This Sunday</h2>
              <p><strong>Sunday worship · 10:00 a.m.</strong></p>
              <p>{parishAddress}</p>
              <p>Visiting for the first time? You’re welcome to join us for worship, prayer and hymns.</p>
              <div className="parish-sunday-actions">
                <a href={parishDirections}>Get directions</a>
                <a href={parishShare}>Share on WhatsApp</a>
                <a href="#hymns" onClick={(event) => { event.preventDefault(); scrollToSection("hymns"); }}>Open hymn library</a>
              </div>
            </section>
            {nextUpcomingEvent && (
            <div className="next-event-card">
              <div className="small-overline">
                SPECIAL PROGRAMMES
              </div>

              {nextUpcomingEvent ? (
                <>
                  <h2 className="next-event-title">
                    {nextUpcomingEvent.title}
                  </h2>

                  <div className="next-event-grid">
                    <div className="next-info">
                      <strong>📅 Date</strong>
                      <span>
                        {nextUpcomingEvent.date}
                      </span>
                    </div>

                    <div className="next-info">
                      <strong>🕑 Time</strong>
                      <span>
                        {nextUpcomingEvent.time}
                      </span>
                    </div>

                    <div className="next-info">
                      <strong>📍 Location</strong>
                      <span>
                        {nextUpcomingEvent.location}
                      </span>
                    </div>
                  </div>

                  <p>{nextUpcomingEvent.description}</p>

                  {renderEventFlyer(nextUpcomingEvent)}

                  <button
                    style={buttonStyle}
                    onClick={() =>
                      scrollToSection("events")
                    }
                  >
                    View Event Details →
                  </button>
                </>
              ) : null}
            </div>
            )}
            <div className="shepherd-welcome" aria-label="Welcome from our Shepherd">
              <figure className="shepherd-welcome-portrait">
                <img src={shepherdPortrait} width="912" height="1136" alt="VSE Shina Akomolafe, Shepherd in Charge" />
                <figcaption><strong>VSE Shina Akomolafe</strong><br />Shepherd in Charge</figcaption>
              </figure>
              {parishWelcomeAddress.length > 0 ? (
                <div className="shepherd-welcome-message">
                  {parishWelcomeAddress.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </div>
              ) : (
                <p className="shepherd-welcome-message">A welcome message from our Shepherd will be shared here soon.</p>
              )}
            </div>
            <div className="parish-welcome">
              <div>
                <h1>Welcome to The Light of Jesus Parish</h1>
                <p>
                  Your online platform for fellowship, learning,
                  worship and spiritual growth.
                </p>
              </div>
              <div className="parish-verse">
                “Let your light so shine before men, that they may see
                your good works, and glorify your Father which is in heaven.”
                <strong>Matthew 5:16</strong>
              </div>
            </div>

            {!nextUpcomingEvent && (
              <div className="next-event-card">
                <div className="small-overline">SPECIAL PROGRAMMES</div>
                <p>Confirmed special services and events will be listed here.</p>
              </div>
            )}

            <div className="practice-card">
              <div className="practice-icon">
                🎶
              </div>

              <h2>Regular Choir Practice</h2>

              <p>
                Every{" "}
                <strong>
                  {choirUpdates.practice.day}
                </strong>{" "}
                at{" "}
                <strong>
                  {choirUpdates.practice.time}
                </strong>
              </p>
            </div>

            <div id="platforms" className="quick-access">
              <h2>Quick Access</h2>

              <p>
                Everything you need, in one place.
              </p>

              <div className="quick-grid">
                <button
                  className="quick-card quick-choir"
                  onClick={() =>
                    scrollToSection("meeting")
                  }
                >
                  <span className="quick-icon">
                    🎤
                  </span>
                  Choir
                </button>

                <button
                  className="quick-card"
                  onClick={() =>
                    scrollToSection("hymns")
                  }
                >
                  <span className="quick-icon">
                    🎼
                  </span>
                  Hymns
                </button>

                <button
                  className="quick-card"
                  onClick={() =>
                    scrollToSection("lessons")
                  }
                >
                  <span className="quick-icon">
                    📖
                  </span>
                  Bible Lessons
                </button>

                <button
                  className="quick-card"
                  onClick={() =>
                    scrollToSection("events")
                  }
                >
                  <span className="quick-icon">
                    📅
                  </span>
                  Events
                </button>

                <button
                  className="quick-card"
                  onClick={() =>
                    scrollToSection("archive")
                  }
                >
                  <span className="quick-icon">
                    🗂️
                  </span>
                  Archive
                </button>

                <button
                  className="quick-card quick-bible"
                  onClick={() =>
                    scrollToSection("bible-class")
                  }
                >
                  <span className="quick-icon">
                    📚
                  </span>
                  Bible Class
                </button>

                <button
                  className="quick-card quick-mens"
                  onClick={() =>
                    scrollToSection("mens-vigil")
                  }
                >
                  <span className="quick-icon">
                    🌙
                  </span>
                  Men's Vigil
                </button>

                <button
                  className="quick-card quick-sunday"
                  onClick={() =>
                    scrollToSection("sunday-school")
                  }
                >
                  <span className="quick-icon">🧒🏾</span>
                  Sunday School
                </button>

                <button
                  className="quick-card quick-womens"
                  onClick={() =>
                    scrollToSection("womens-group")
                  }
                >
                  <span className="quick-icon">👩🏾‍🤝‍👩🏾</span>
                  Women's Group
                </button>

                <button
                  className="quick-card quick-media"
                  onClick={() =>
                    scrollToSection("media")
                  }
                >
                  <span className="quick-icon">🎬</span>
                  Media
                </button>

                <button
                  className="quick-card"
                  onClick={() =>
                    window.open(
                      whatsappLink,
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                >
                  <span className="quick-icon">
                    💬
                  </span>
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="section" aria-labelledby="gallery-heading">
          <div className="parish-content-card">
            <span className="small-overline">OUR PARISH IN PICTURES</span>
            <h2 id="gallery-heading">Parish Gallery</h2>
            <p className="parish-content-intro">Celebrating worship, fellowship and special moments in our parish family.</p>
            {parishGallery.length > 0 ? (
              <div className="parish-photo-grid">
                {parishGallery.map((photo) => (
                  <figure key={photo.id}>
                    <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`Open photograph: ${photo.alt} (new tab)`}>
                      <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width="640" height="480" />
                    </a>
                    {photo.caption && <figcaption>{photo.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="parish-gallery-empty">
                <span aria-hidden="true">🖼️</span>
                <h3>Parish photographs coming soon</h3>
                <p>Visit again to see photographs from our parish activities and celebrations.</p>
              </div>
            )}
          </div>
        </section>

        <section
          id="meeting"
          className="section department-section choir-section"
        >
          <div className="meeting-hero choir-meeting-hero">
            <span className="meeting-live">
              ● OBANIMISTUDIO LIVE
            </span>

            <h2>🎥 Choir Meeting Room</h2>

            <p>
              The Light of Jesus Parish Choir
            </p>

            <div>
              <strong>
                Regular Choir Practice
              </strong>

              <div className="meeting-time">
                Every Saturday • 2:00 PM
              </div>
            </div>

            <div className="action-row">
              <button
                className="meeting-button-gold"
                onClick={() =>
                  window.open(
                    meetingLink,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                🎥 Join Live Meeting
              </button>

              <button
                className="meeting-button-light"
                onClick={copyMeetingLink}
              >
                🔗 Copy Meeting Link
              </button>

              <button
                className="meeting-button-light"
                onClick={() =>
                  window.open(
                    whatsappLink,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                💬 WhatsApp Group
              </button>
            </div>
          </div>

          <h3 className="tips-heading">
            Before Joining
          </h3>

          <div className="tips-grid">
            <div className="tip-card">
              🤫 Find a quiet place before joining.
            </div>

            <div className="tip-card">
              🎧 Use headphones or earphones where
              possible.
            </div>

            <div className="tip-card">
              🎤 Keep your microphone muted when not
              speaking.
            </div>

            <div className="tip-card">
              📹 Allow browser microphone and camera
              permissions.
            </div>

            <div className="tip-card full">
              ⚠️ If two devices are in the same room,
              mute one device or use headphones to
              prevent feedback.
            </div>
          </div>
        </section>

        <section
          id="hymns"
          className="section"
        >
          <h2 style={sectionTitleStyle}>
            🎼 Hymn Library
          </h2>

          <p className="section-intro">
            Search, open and read choir hymns clearly
            in English and Yoruba.
          </p>

          {!hymnPickerOpen ? (
            <button style={buttonStyle} onClick={() => setHymnPickerOpen(true)}>🎼 All hymns — choose a hymn</button>
          ) : selectedHymn ? (
            <div className="hymn-reader">
              <div className="reader-toolbar">
                <button
                  style={secondaryButtonStyle}
                  onClick={() =>
                    setSelectedHymn(null)
                  }
                >
                  ← Back to search
                </button>

                <div className="font-controls">
                  <button
                    style={buttonStyle}
                    onClick={() =>
                      setHymnFontSize((size) =>
                        Math.max(14, size - 2)
                      )
                    }
                  >
                    A−
                  </button>

                  <button
                    style={buttonStyle}
                    onClick={() =>
                      setHymnFontSize((size) =>
                        Math.min(30, size + 2)
                      )
                    }
                  >
                    A+
                  </button>
                </div>
              </div>

              <div className="hymn-title-area">
                <h2 className="hymn-number">
                  Hymn {selectedHymn.number}
                </h2>

                <h3>
                  {selectedHymn.title}
                </h3>

                <p>
                  {selectedHymn.category}
                </p>
              </div>

              {(() => {
                const {
                  english,
                  yoruba,
                } = getBilingualLyrics(
                  selectedHymn.lyrics
                );

                return (
                  <div className="bilingual-grid">
                    <div className="language-column">
                      <h4 className="language-heading">
                        English
                      </h4>

                      <div
                        className="lyrics-text"
                        style={{
                          fontSize:
                            `${hymnFontSize}px`,
                        }}
                      >
                        {english}
                      </div>
                    </div>

                    <div className="language-column">
                      <h4 className="language-heading">
                        Yoruba
                      </h4>

                      <div
                        className="lyrics-text"
                        style={{
                          fontSize:
                            `${hymnFontSize}px`,
                        }}
                      >
                        {yoruba ||
                          "Yoruba version not yet available."}
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="reader-nav">
                <button
                  style={secondaryButtonStyle}
                  onClick={openPreviousHymn}
                  disabled={hymns[0]?.number === selectedHymn.number}
                >
                  ← Previous
                </button>

                <button
                  style={buttonStyle}
                  onClick={openNextHymn}
                  disabled={hymns[hymns.length - 1]?.number === selectedHymn.number}
                >
                  Next →
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="search-row">
                <input
                  type="text"
                  placeholder="Search hymn number, English or Yoruba lyrics..."
                  aria-label="Search hymn number, English or Yoruba lyrics"
                  value={hymnSearch}
                  onChange={(e) =>
                    setHymnSearch(e.target.value)
                  }
                  className="modern-input"
                />

                <select
                  value={hymnCategory}
                  onChange={(e) =>
                    setHymnCategory(e.target.value)
                  }
                  className="modern-select"
                >
                  {hymnCategories.map(
                    (category) => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category}
                      </option>
                    )
                  )}
                </select>
              </div>

              {filteredHymns.slice(0, hymnSearch.trim() ? 20 : hymnVisibleCount).map((hymn) => (
                <div
                  key={hymn.number}
                  className="list-card"
                >
                  <div className="hymn-list-number">
                    HYMN {hymn.number}
                  </div>

                  <h3 className="hymn-list-title">
                    {hymn.title}
                  </h3>

                  <p className="hymn-list-category">
                    {hymn.category}
                  </p>

                  <button
                    style={buttonStyle}
                    onClick={() =>
                      setSelectedHymn(hymn)
                    }
                  >
                    🎼 Open Hymn →
                  </button>
                </div>
              ))}

              {!hymnSearch.trim() ? (
                <p className="section-intro">Showing {Math.min(hymnVisibleCount, filteredHymns.length)} of {filteredHymns.length} hymns. Search by number, English title or Yoruba lyrics.</p>
              ) : filteredHymns.length === 0 ? (
                <p className="section-intro">
                  No hymns match your search.
                </p>
              ) : (
                <p className="section-intro">
                  Showing {Math.min(20, filteredHymns.length)} of {filteredHymns.length} matches. Refine your search if needed.
                </p>
              )}

              {!hymnSearch.trim() && filteredHymns.length > hymnVisibleCount && <button style={buttonStyle} onClick={() => setHymnVisibleCount((count) => count + 40)}>Load 40 more hymns</button>}
              <button style={secondaryButtonStyle} onClick={() => setHymnPickerOpen(false)}>Close hymn selector</button>
            </>
          )}
        </section>

        <section
          id="lessons"
          className="section"
        >
          <h2 style={sectionTitleStyle}>
            📖 CCC Bible Lessons {lessonYear}
          </h2>

          <p className="section-intro">
            Browse the 2026 and 2027 CCC Worldwide Bible Lessons by year, month, scripture or theme.
            The current year's current month opens automatically.
          </p>

          {lessonYear === "2026" && upcomingEvents.some((event) => event.id === 5) && (
            <p className="section-intro">
              <strong>Local Crossover Service:</strong> Thursday 31 December begins at <strong>9:30 PM (UK time)</strong> at The Light of Jesus Parish. The 10 PM time in the worldwide Bible lesson booklet is unchanged.
            </p>
          )}

          {lessonYear === "2027" && (
            <p className="section-intro">The worldwide booklet's service times are shown. The Light of Jesus Parish Sunday worship starts at 10:00 AM; check parish announcements for local special-service times.</p>
          )}

          {selectedLesson ? (
            <div className="lesson-detail">
              <button
                style={secondaryButtonStyle}
                onClick={() =>
                  setSelectedLesson(null)
                }
              >
                ← Back to Bible Lessons
              </button>

              <div className="lesson-detail-header">
                <span className="small-badge">
                  CCC BIBLE LESSONS • {selectedLesson.year}
                </span>

                <h2>
                  {selectedLesson.displayDate}
                </h2>

                {selectedLesson.weeklyTheme && <p>Weekly theme: {selectedLesson.weeklyTheme}</p>}
                {selectedLesson.monthlyTheme && <p>Monthly theme: {selectedLesson.monthlyTheme}</p>}
                {selectedLesson.sourceNote && <p role="note">{selectedLesson.sourceNote}</p>}
                {selectedLesson.special && (
                  <div className="lesson-special">
                    ✦ {selectedLesson.special}
                  </div>
                )}
              </div>

              {groupLessonReadings(
                selectedLesson
              ).map((group) => (
                <div
                  className="service-group"
                  key={group.key}
                >
                  <div className="service-heading">
                    <span>
                      {group.service ||
                        "Bible Lesson Service"}
                    </span>

                    {group.time && (
                      <span>
                        🕑 {group.time}
                      </span>
                    )}
                  </div>

                  {group.generalIdea && <p><strong>{group.generalIdea}</strong></p>}
                  {group.readings.map(
                    (item, index) => (
                      <div
                        className="service-reading"
                        key={`${item.lesson}-${item.scripture}-${index}`}
                      >
                        <div className="service-reading-label">
                          {item.lesson}
                        </div>

                        <div className="service-reading-scripture">
                          📖 {item.scripture}
                        </div>
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="search-row lesson-search-row">
                <input
                  type="text"
                  placeholder="Search date, scripture or theme..."
                  aria-label="Search Bible lessons"
                  value={lessonSearch}
                  onChange={(e) =>
                    setLessonSearch(e.target.value)
                  }
                  className="modern-input"
                />

                <select
                  aria-label="Bible lesson year"
                  value={lessonYear}
                  onChange={(e) => {
                    setLessonYear(e.target.value);
                    setLessonMonth(getClosestLessonMonth(e.target.value));
                    setLessonSearch("");
                  }}
                  className="modern-select"
                >
                  {lessonYears.map((year) => <option key={year} value={year}>{year}</option>)}
                </select>
                <select
                  aria-label="Bible lesson month"
                  value={lessonMonth}
                  onChange={(e) =>
                    setLessonMonth(e.target.value)
                  }
                  className="modern-select"
                >
                  {lessonMonths.map((month) => (
                    <option
                      key={month}
                      value={month}
                    >
                      {month === "All"
                        ? "All Months"
                        : month}
                    </option>
                  ))}
                </select>
              </div>

              {selectedMonthTheme && <p><strong>Monthly theme: {selectedMonthTheme}</strong></p>}
              {lessonYear === "2027" && (
                <>
                  <details className="notice-card harvest-readings">
                    <summary><strong>Harvest festival readings (2027)</strong></summary>
                    <ol>
                      {harvestReadings2027.map(([first, second], index) => (
                        <li key={first}>{first} • {second}{index === 2 && <p>The source prints Exodus 34:27–24; the descending verse range needs parish confirmation.</p>}</li>
                      ))}
                    </ol>
                  </details>
                </>
              )}
              {filteredLessons.length === 0 && <p>No lessons found. Try another month or search term.</p>}

              {filteredLessons.map(
                (lesson) => {
                  const groups =
                    groupLessonReadings(lesson);

                  const previewReadings = (
                    lesson.readings || []
                  ).slice(0, 3);

                  return (
                    <div
                      key={
                        lesson.id ||
                        lesson.date
                      }
                      className="list-card"
                    >
                      <div className="lesson-summary">
                        <span className="small-badge">
                          {lesson.month}{" "}
                          {lesson.year}
                        </span>

                        {lesson.special && (
                          <span className="lesson-special">
                            ✦ {lesson.special}
                          </span>
                        )}
                      </div>

                      <h3 className="lesson-date">
                        {lesson.displayDate}
                      </h3>
                      {lesson.weeklyTheme && <p>Theme: {lesson.weeklyTheme}</p>}
                      {lesson.sourceNote && <p role="note">{lesson.sourceNote}</p>}

                      <div className="lesson-preview">
                        {previewReadings.map(
                          (item, index) => (
                            <div
                              className="lesson-preview-box"
                              key={`${item.scripture}-${index}`}
                            >
                              <strong>
                                {item.time
                                  ? `${item.time} • `
                                  : ""}
                                {item.lesson}
                              </strong>

                              <span>
                                📖 {item.scripture}
                                {item.generalIdea && <span className="lesson-preview-idea">{item.generalIdea}</span>}
                              </span>
                            </div>
                          )
                        )}
                      </div>

                      <p>
                        {groups.length === 1
                          ? "1 service schedule"
                          : `${groups.length} service schedules`}
                      </p>

                      <button
                        style={buttonStyle}
                        onClick={() =>
                          setSelectedLesson(lesson)
                        }
                      >
                        📖 View Full Lessons →
                      </button>
                    </div>
                  );
                }
              )}
            </>
          )}
        </section>

        <section
          id="events"
          className="section"
        >
          <h2 style={sectionTitleStyle}>
            📅 Events
          </h2>

          <p className="section-intro">
            Current and upcoming parish programmes, rehearsals,
            worship services and special events will appear here.
          </p>

          {upcomingEvents.length > 0 ? (
            upcomingEvents.map(renderEventCard)
          ) : (
            <div className="notice-card">
              <div style={{ fontSize: "32px" }}>📅</div>
              <h2>No current event announcement</h2>
              <p>
                New event information will be published here as soon
                as it is confirmed.
              </p>
            </div>
          )}
        </section>

        <section
          id="archive"
          className="section"
        >
          <h2 style={sectionTitleStyle}>
            🗂️ Parish Archive
          </h2>

          <p className="section-intro">
            Completed services, past events, vigils and parish
            programmes are preserved here for reference.
          </p>

          {completedEvents.length > 0 && (
            <div className="past-events">
              <h2>📅 Completed Events & Services</h2>
              {completedEvents.map(renderEventCard)}
            </div>
          )}

          {programmes.archive?.length > 0 && (
            <div style={{ marginTop: "34px" }}>
              <h2 style={{ textAlign: "center", color: colours.deepPurple }}>
                🌙 Past Programmes & Vigils
              </h2>

              {programmes.archive.map((programme, index) => (
                <div
                  key={`${programme.title}-${index}`}
                  className="programme-card"
                  style={{ ...programmeCardStyle, marginTop: "18px" }}
                >
                  <span className="small-badge">
                    {programme.type || "PAST PROGRAMME"}
                  </span>

                  <h2 style={{ color: colours.purple, marginTop: "15px" }}>
                    {programme.title}
                  </h2>

                  {programme.day && (
                    <div className="programme-info" style={programmeInfoStyle}>
                      <strong>📅 Day / Date</strong>
                      <div>{programme.day}</div>
                    </div>
                  )}

                  {programme.time && (
                    <div className="programme-info" style={programmeInfoStyle}>
                      <strong>🕑 Time</strong>
                      <div>{programme.time}</div>
                    </div>
                  )}

                  {programme.theme && (
                    <div className="programme-info" style={programmeInfoStyle}>
                      <strong>💡 Theme / Topic</strong>
                      <div>{programme.theme}</div>
                    </div>
                  )}

                  {programme.bibleText && (
                    <div className="programme-info" style={programmeInfoStyle}>
                      <strong>📖 Bible Text</strong>
                      <div>{programme.bibleText}</div>
                    </div>
                  )}

                  {programme.speaker && (
                    <div className="programme-info" style={programmeInfoStyle}>
                      <strong>👤 Speaker</strong>
                      <div>{programme.speaker}</div>
                    </div>
                  )}

                  {programme.details && (
                    <div className="programme-info" style={programmeInfoStyle}>
                      <strong>📝 Details</strong>
                      <div>{programme.details}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {completedEvents.length === 0 &&
            !programmes.archive?.length && (
              <div className="notice-card">
                <h2>Archive ready</h2>
                <p>
                  Past flyers, rotas and programmes will appear here
                  when they are added.
                </p>
              </div>
            )}
        </section>

        <section
          id="bible-class"
          className="section department-section bible-section"
        >
          <h2 style={sectionTitleStyle}>
            📚 Bible Class
          </h2>

          <p className="section-intro">
            Grow deeper in the Word of God through
            Bible teaching, study and discussion.
          </p>

          <div className="programme-card" style={programmeCardStyle}>
            <span className="small-badge">
              BIBLE CLASS
            </span>

            <h2
              style={{
                color: colours.purple,
                marginTop: "15px",
              }}
            >
              {programmes.bibleClass.title}
            </h2>

            <div className="programme-info" style={programmeInfoStyle}>
              <strong>📅 Day / Date</strong>
              <div>
                {programmes.bibleClass.day ||
                  "To be updated"}
              </div>
            </div>

            <div className="programme-info" style={programmeInfoStyle}>
              <strong>🕑 Time</strong>
              <div>
                {programmes.bibleClass.time ||
                  "To be updated"}
              </div>
            </div>

            <div className="programme-info" style={programmeInfoStyle}>
              <strong>💡 Theme / Topic</strong>
              <div>
                {programmes.bibleClass.theme ||
                  "To be updated"}
              </div>
            </div>

            <div className="programme-info" style={programmeInfoStyle}>
              <strong>📖 Bible Text</strong>
              <div>
                {programmes.bibleClass.bibleText ||
                  "To be updated"}
              </div>
            </div>

            <div className="programme-info" style={programmeInfoStyle}>
              <strong>👤 Teacher</strong>
              <div>
                {programmes.bibleClass.teacher ||
                  "To be updated"}
              </div>
            </div>

            {programmes.bibleClass.details && (
              <div className="programme-info" style={programmeInfoStyle}>
                <strong>📝 Details</strong>
                <div>
                  {programmes.bibleClass.details}
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="sunday-school" className="section department-section sunday-section">
          <h2 style={sectionTitleStyle}>🧒🏾 Sunday School</h2>

          <p className="section-intro">
            Bible teaching, learning and Christian fellowship for children.
          </p>

          <div className="meeting-hero sunday-meeting-hero" style={{ marginBottom: "28px" }}>
            <span className="meeting-live">● OBANIMISTUDIO LIVE</span>
            <h2>🧒🏾 Sunday School Meeting Room</h2>
            <p>CCC The Light of Jesus Parish Sunday School</p>
            <div>
              <strong>Teaching, Learning and Children's Fellowship</strong>
              <div className="meeting-time">Open when a meeting is announced</div>
            </div>
            <div className="action-row">
              <button
                className="meeting-button-gold"
                onClick={() =>
                  window.open(
                    sundaySchoolMeetingLink,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                🎥 Join Live Meeting
              </button>
              <button
                className="meeting-button-light"
                onClick={() =>
                  copyDepartmentMeetingLink(
                    sundaySchoolMeetingLink,
                    "Sunday School"
                  )
                }
              >
                🔗 Copy Meeting Link
              </button>
            </div>
          </div>
        </section>

        <section
          id="mens-vigil"
          className="section department-section mens-section"
        >
          <h2 style={sectionTitleStyle}>
            🌙 Men's Vigil
          </h2>

          <p className="section-intro">
            A time of prayer, worship, teaching and
            spiritual fellowship.
          </p>

          <div className="meeting-hero mens-meeting-hero" style={{ marginBottom: "28px" }}>
            <span className="meeting-live">
              ● OBANIMISTUDIO LIVE
            </span>

            <h2>🌙 Men's Meeting Room</h2>

            <p>CCC The Light of Jesus Parish Men's Group</p>

            <div>
              <strong>Men's Fellowship and Vigil</strong>
              <div className="meeting-time">
                Open when a meeting is announced
              </div>
            </div>

            <div className="action-row">
              <button
                className="meeting-button-gold"
                onClick={() =>
                  window.open(
                    mensMeetingLink,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                🎥 Join Live Meeting
              </button>

              <button
                className="meeting-button-light"
                onClick={copyMensMeetingLink}
              >
                🔗 Copy Meeting Link
              </button>

              <button
                className="meeting-button-light"
                onClick={() =>
                  window.open(
                    mensWhatsappLink,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                💬 Men's WhatsApp Group
              </button>
            </div>
          </div>

          <div className="programme-card" style={programmeCardStyle}>
            <span className="small-badge">MEN&apos;S VIGIL PROGRAMME</span>
            <h2>{programmes.mensVigil.theme}</h2>
            <p><strong>{programmes.mensVigil.day} · {programmes.mensVigil.time} (11:00 pm)</strong></p>
            <p>Using What God Has Given You · Anchor scripture: Exodus 4:2</p>
            <a
              href={`${import.meta.env.BASE_URL}flyers/mens-vigil-2026-10-02.jpeg?v=2`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the full-size men's vigil programme for 2 October 2026"
            >
              <img
                src={`${import.meta.env.BASE_URL}flyers/mens-vigil-2026-10-02.jpeg?v=2`}
                alt="CCC The Light of Jesus Parish men's vigil programme: What Is in Your Hand? Using What God Has Given You. Friday 2 October 2026 at 23:00. Anchor scripture Exodus 4:2. Moderator Bro Dare; opening hymn 694; opening prayer Leader Temidayo; song ministration hymn 527 led by Leader Temidayo; Session 1 Stop Looking at What You Don’t Have, led by Prophet Olumide; prayer chain Evangelist Adefolalu; Session 2 VSE Shina Akomolafe, Shepherd-in-Charge; benediction Shepherd-in-Charge."
                width="1024"
                height="1536"
                loading="lazy"
                style={{ display: "block", width: "100%", maxWidth: "850px", height: "auto", margin: "20px auto", borderRadius: "16px" }}
              />
              Open full-size flyer
            </a>
          </div>
        </section>

        <section id="womens-group" className="section department-section womens-section">
          <h2 style={sectionTitleStyle}>
            👩🏾‍🤝‍👩🏾 Women's Group
          </h2>

          <p className="section-intro">
            A dedicated space for women of the parish to connect,
            worship, learn, serve and grow together in faith.
          </p>

          <div className="meeting-hero womens-meeting-hero" style={{ marginBottom: "28px" }}>
            <span className="meeting-live">● OBANIMISTUDIO LIVE</span>
            <h2>👩🏾‍🤝‍👩🏾 Women's Meeting Room</h2>
            <p>CCC The Light of Jesus Parish Women's Group</p>
            <div>
              <strong>Women's Fellowship, Planning and Prayer</strong>
              <div className="meeting-time">Open when a meeting is announced</div>
            </div>
            <div className="action-row">
              <button
                className="meeting-button-gold"
                onClick={() =>
                  window.open(womensMeetingLink, "_blank", "noopener,noreferrer")
                }
              >
                🎥 Join Live Meeting
              </button>
              <button
                className="meeting-button-light"
                onClick={() =>
                  copyDepartmentMeetingLink(womensMeetingLink, "Women's")
                }
              >
                🔗 Copy Meeting Link
              </button>
            </div>
          </div>

          <div className="programme-placeholder-grid">
            <div className="programme-placeholder-card">
              <span className="small-badge">WOMEN'S GROUP</span>
              <h3>Programme & Fellowship</h3>
              <p>
                Meeting dates, themes, speakers and parish women's
                programmes will be shared here as they are confirmed.
              </p>
            </div>
            <div className="programme-placeholder-card">
              <span className="small-badge">COMMUNITY</span>
              <h3>Service & Support</h3>
              <p>
                A home for announcements, outreach, support activities
                and opportunities to serve together.
              </p>
            </div>
          </div>
        </section>

        <section id="media" className="section department-section media-section">
          <h2 style={sectionTitleStyle}>
            🎬 Media
          </h2>

          <p className="section-intro">
            Parish media for worship, teaching, memories and ministry.
          </p>

          <div className="meeting-hero media-meeting-hero" style={{ marginBottom: "28px" }}>
            <span className="meeting-live">● OBANIMISTUDIO LIVE</span>
            <h2>🎬 Media Meeting Room</h2>
            <p>CCC The Light of Jesus Parish Media Team</p>
            <div>
              <strong>Media Production and Communications</strong>
              <div className="meeting-time">Open when a meeting is announced</div>
            </div>
            <div className="action-row">
              <button
                className="meeting-button-gold"
                onClick={() =>
                  window.open(mediaMeetingLink, "_blank", "noopener,noreferrer")
                }
              >
                🎥 Join Live Meeting
              </button>
              <button
                className="meeting-button-light"
                onClick={() =>
                  copyDepartmentMeetingLink(mediaMeetingLink, "Media")
                }
              >
                🔗 Copy Meeting Link
              </button>
            </div>
          </div>

          <div className="programme-placeholder-grid">
            <div className="programme-placeholder-card">
              <span className="small-badge">VIDEO</span>
              <h3>Videos & Recorded Programmes</h3>
              <p>
                Service recordings, choir ministrations, Bible teaching
                and special parish programmes can be organised here.
              </p>
            </div>
            <div className="programme-placeholder-card">
              <span className="small-badge">PHOTO / AUDIO</span>
              <h3>Photos & Audio</h3>
              <p>
                Parish photographs, audio messages and other approved
                media will be available here as the library grows.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 style={sectionTitleStyle}>
            📢 Choir Announcements
          </h2>

          <p className="section-intro">
            Important information and choir updates.
          </p>

          {choirUpdates.announcements.length > 0 ? (
            <div className="announcement-grid">
              {choirUpdates.announcements.map((announcement) => (
                <div
                  key={announcement.id}
                  className={`announcement-card ${
                    announcement.priority === "Important"
                      ? "important"
                      : ""
                  }`}
                >
                  <div className="announcement-top">
                    <span>📅 {announcement.date}</span>
                    <span className="small-badge">
                      {announcement.priority}
                    </span>
                  </div>
                  <h3>{announcement.title}</h3>
                  <p>{announcement.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="notice-card">
              <div style={{ fontSize: "32px" }}>📢</div>
              <h2>No current announcement</h2>
              <p>
                New choir information will be published here when
                it is confirmed.
              </p>
            </div>
          )}
        </section>

        <section className="section">
          <div className="notice-card">
            <div style={{ fontSize: "32px" }}>
              📌
            </div>

            <h2>
              {choirUpdates.notice.title}
            </h2>

            <p>
              {choirUpdates.notice.message}
            </p>
          </div>
        </section>

        <section
          className="section"
          style={{
            paddingBottom: "62px",
          }}
        >
          <div className="weekly-verse">
            <div style={{ fontSize: "31px" }}>
              📖
            </div>

            <h2>
              {choirUpdates.weeklyVerse.title}
            </h2>

            <p>
              “{choirUpdates.weeklyVerse.verse}”
            </p>

            <strong>
              {choirUpdates.weeklyVerse.reference}
            </strong>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-church">
          Celestial Church of Christ
        </div>

        <div className="footer-choir">
          The Light of Jesus Parish
        </div>

        <div className="footer-contact">
          📍 Millennium Hall, Church St, Purton, Swindon SN5 4DT
          <br />
          ⛪ Sunday Worship Service: <strong>10:00 a.m.</strong>
          <br />
          Shepherd in Charge: <strong>VSE Shina Akomolafe</strong>
          {" • "}
          <a href="tel:+447414105000">+44 7414 105000</a>
        </div>

        <img
          src={obanimiLogo}
          alt="ObanimiStudio"
          className="footer-logo"
        />

        <div className="footer-credit">
          Designed & Powered by ObanimiStudio
        </div>

        <div className="footer-tagline">
          Digital solutions for Kingdom impact.
        </div>
      </footer>
    </div>
  );
}

export default App;

