import {
  Search,
  Bell,
  UserRound,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

import universityLogo from "../assets/university-logo.png";

function Header({
  searchQuery,
  onSearch,
  onMenuToggle,
  isSidebarOpen,
  theme,
  onThemeToggle,
  onNavigate,
}) {
  const isDarkMode = theme === "dark";

  return (
    <header
      className={`header ${isSidebarOpen ? "sidebar-is-open" : ""}`}
    >
      {!isSidebarOpen && (
        <button
          className="mobile-menu-button"
          type="button"
          onClick={onMenuToggle}
          aria-label="فتح القائمة الرئيسية"
          aria-expanded={isSidebarOpen}
        >
          <Menu size={22} />
        </button>
      )}

      <div className="header-brand">
        <img src={universityLogo} alt="شعار الجامعة" />

        <div className="brand-text">
          <h2>بوابة الخدمات الجامعية</h2>
          <span>University Services Portal</span>
        </div>
      </div>

      <div className="header-search">
        <Search size={19} />

        <input
          type="search"
          placeholder="ابحث عن خدمة أو طلب..."
          value={searchQuery}
          onChange={(event) => onSearch(event.target.value)}
          aria-label="البحث في الخدمات والطلبات"
        />

        {searchQuery && (
          <button
            type="button"
            className="search-clear-button"
            onClick={() => onSearch("")}
            aria-label="مسح البحث"
          >
            <X size={17} />
          </button>
        )}
      </div>

      <div className="header-actions">
        <button
          className="theme-toggle-button"
          type="button"
          onClick={onThemeToggle}
          aria-label={
            isDarkMode
              ? "تفعيل الوضع النهاري"
              : "تفعيل الوضع الليلي"
          }
          title={isDarkMode ? "الوضع النهاري" : "الوضع الليلي"}
        >
          {isDarkMode ? (
            <Sun size={21} />
          ) : (
            <Moon size={21} />
          )}
        </button>

        {!isSidebarOpen && (
          <button
            className="notification-button"
            type="button"
            onClick={() => onNavigate("الإشعارات")}
            aria-label="الإشعارات"
          >
            <Bell size={21} />
            <span className="notification-dot"></span>
          </button>
        )}

        <button
          className="header-profile"
          type="button"
          onClick={() => onNavigate("الملف الشخصي")}
          aria-label="الانتقال إلى الملف الشخصي"
        >
          <UserRound size={23} />

          <div>
            <strong>الطالب</strong>
            <span>طالب جامعي</span>
          </div>
        </button>
      </div>
    </header>
  );
}

export default Header;