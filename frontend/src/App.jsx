import { useState, useEffect } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HeroBanner from "./components/HeroBanner";
import StatsCards from "./components/StatsCards";
import Services from "./components/Services";
import RecentRequests from "./components/RecentRequests";
import { services, requests } from "./data/data";

import "./App.css";

function normalizeArabicText(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

function App() {
  const [activePage, setActivePage] = useState("لوحة التحكم");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // منع تمرير الصفحة الخلفية عند فتح القائمة على الهواتف
  useEffect(() => {
    if (!isSidebarOpen || window.innerWidth > 700) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isSidebarOpen]);

  const normalizedQuery = normalizeArabicText(searchQuery);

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

  const handleNavigate = (page) => {
    setActivePage(page);
    setSearchQuery("");

    if (window.innerWidth <= 700) {
      setIsSidebarOpen(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  const renderPage = () => {
    if (searchQuery.trim()) {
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
                جرّب استخدام كلمات مختلفة أو تأكد من كتابة عبارة البحث بشكل
                صحيح.
              </p>

              <button
                type="button"
                className="clear-search-button"
                onClick={clearSearch}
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

  return (
    <div className="app-container" dir="rtl">
      <Header
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        onMenuToggle={() => setIsSidebarOpen((prev) => !prev)}
        isSidebarOpen={isSidebarOpen}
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
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="main-content">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;