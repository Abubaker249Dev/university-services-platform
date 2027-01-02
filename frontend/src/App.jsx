import { useState, useEffect, useMemo } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HeroBanner from "./components/HeroBanner";
import StatsCards from "./components/StatsCards";
import Services from "./components/Services";
import RecentRequests from "./components/RecentRequests";

import { services, requests } from "./data/data";

import "./App.css";

/* ========================================
   Arabic Text Normalization
======================================== */

function normalizeArabicText(text = "") {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

/* ========================================
   Main Application
======================================== */

function App() {
  const [activePage, setActivePage] = useState("لوحة التحكم");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  /* ----------------------------------------
     Theme Management
  ---------------------------------------- */

  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("university-portal-theme");

      return savedTheme === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("university-portal-theme", theme);
    } catch {
      // يستمر الموقع بالعمل حتى إذا تعذر حفظ الوضع
    }

    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  /* ----------------------------------------
     Mobile Sidebar Scroll Lock
  ---------------------------------------- */

  useEffect(() => {
    if (!isSidebarOpen) return;

    const mobileQuery = window.matchMedia("(max-width: 700px)");

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    const updateScrollLock = () => {
      if (mobileQuery.matches) {
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
      } else {
        document.body.style.overflow = previousBodyOverflow;
        document.documentElement.style.overflow = previousHtmlOverflow;
      }
    };

    updateScrollLock();

    mobileQuery.addEventListener("change", updateScrollLock);

    return () => {
      mobileQuery.removeEventListener("change", updateScrollLock);

      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isSidebarOpen]);

  /* ----------------------------------------
     Search
  ---------------------------------------- */

  const normalizedQuery = normalizeArabicText(searchQuery);

  const searchResults = useMemo(() => {
    if (!normalizedQuery) {
      return {
        hasMatchingService: false,
        hasMatchingRequest: false,
      };
    }

    const hasMatchingService = services.some((service) => {
      return (
        normalizeArabicText(service.title).includes(normalizedQuery) ||
        normalizeArabicText(service.description).includes(normalizedQuery)
      );
    });

    const hasMatchingRequest = requests.some((request) => {
      return (
        normalizeArabicText(request.id).includes(normalizedQuery) ||
        normalizeArabicText(request.service).includes(normalizedQuery) ||
        normalizeArabicText(request.date).includes(normalizedQuery) ||
        normalizeArabicText(request.status).includes(normalizedQuery)
      );
    });

    return {
      hasMatchingService,
      hasMatchingRequest,
    };
  }, [normalizedQuery]);

  /* ----------------------------------------
     Navigation
  ---------------------------------------- */

  const handleNavigate = (page) => {
    setActivePage(page);
    setSearchQuery("");

    if (window.matchMedia("(max-width: 700px)").matches) {
      setIsSidebarOpen(false);
    }
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen((previousState) => !previousState);
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  /* ----------------------------------------
     Theme Toggle
  ---------------------------------------- */

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  /* ----------------------------------------
     Search Rendering
  ---------------------------------------- */

  const renderSearchResults = () => {
    const { hasMatchingService, hasMatchingRequest } = searchResults;

    if (!hasMatchingService && !hasMatchingRequest) {
      return (
        <section className="search-results-area">
          <div className="section-heading">
            <div>
              <h2>نتائج البحث</h2>
              <p>نتائج البحث عن: {searchQuery}</p>
            </div>
          </div>

          <div className="search-empty-state">
            <div className="search-empty-icon">
              <span>⌕</span>
            </div>

            <h3>لم نعثر على نتائج مطابقة</h3>

            <p>
              جرّب استخدام كلمات مختلفة أو تأكد من كتابة عبارة البحث بشكل صحيح.
            </p>

            <button
              type="button"
              className="clear-search-button"
              onClick={() => setSearchQuery("")}
            >
              مسح البحث
            </button>
          </div>
        </section>
      );
    }

    return (
      <section className="search-results-area">
        <div className="section-heading">
          <div>
            <h2>نتائج البحث</h2>
            <p>النتائج المطابقة لعبارة البحث: {searchQuery}</p>
          </div>
        </div>

        {hasMatchingService && <Services searchQuery={searchQuery} />}

        {hasMatchingRequest && <RecentRequests searchQuery={searchQuery} />}
      </section>
    );
  };

  /* ----------------------------------------
     Page Rendering
  ---------------------------------------- */

  const renderPage = () => {
    if (searchQuery.trim()) {
      return renderSearchResults();
    }

    switch (activePage) {
      case "لوحة التحكم":
        return (
          <>
            <HeroBanner />
            <StatsCards />
            <Services />
            <RecentRequests />
          </>
        );

      case "الخدمات الجامعية":
        return <Services />;

      case "متابعة الطلبات":
        return <RecentRequests />;

      default:
        return (
          <section className="page-placeholder">
            <h2>{activePage}</h2>
            <p>سيتم تجهيز هذا القسم وإضافة وظائفه في المراحل القادمة.</p>
          </section>
        );
    }
  };

  /* ----------------------------------------
     Application Layout
  ---------------------------------------- */

  return (
    <div className="app-container" dir="rtl" data-theme={theme}>
      <Header
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        onMenuToggle={handleMenuToggle}
        isSidebarOpen={isSidebarOpen}
        theme={theme}
        onThemeToggle={toggleTheme}
        onNavigate={handleNavigate}
      />

      <div
        className={`dashboard-layout ${
          searchQuery.trim() ? "search-active" : ""
        } ${isSidebarOpen ? "sidebar-open" : ""}`}
      >
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
          isOpen={isSidebarOpen}
          onClose={handleSidebarClose}
        />

        <main className="main-content">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
