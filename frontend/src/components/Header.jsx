import {
  Search,
  Bell,
  UserCircle,
  Menu,
  X,
} from "lucide-react";

import universityLogo from "../assets/university-logo.png";

function Header({
  searchQuery,
  onSearch,
  onMenuToggle,
  isSidebarOpen,
}) {
  return (
    <header className="header">
      <div className="header-brand">
        <img src={universityLogo} alt="شعار الجامعة" />

        <div className="brand-text">
          <h2>بوابة الخدمات الجامعية</h2>
          <span>University Services Portal</span>
        </div>
      </div>

      <button
        className="mobile-menu-button"
        type="button"
        onClick={onMenuToggle}
        aria-label={isSidebarOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={isSidebarOpen}
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className="header-search">
        <Search size={20} />

        <input
          type="search"
          placeholder="ابحث عن خدمة أو طلب..."
          aria-label="البحث عن خدمة أو طلب"
          value={searchQuery}
          onChange={(event) => onSearch(event.target.value)}
        />

        {searchQuery.trim() && (
          <button
            className="search-clear-button"
            type="button"
            onClick={() => onSearch("")}
            aria-label="مسح البحث"
            title="مسح البحث"
          >
            <X size={17} />
          </button>
        )}
      </div>

      <div className="header-actions">
        <button
          className="notification-button"
          type="button"
          aria-label="الإشعارات"
        >
          <Bell size={22} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-profile">
          <UserCircle size={34} />

          <div>
            <strong>اسم الطالب</strong>
            <span>طالب جامعي</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;