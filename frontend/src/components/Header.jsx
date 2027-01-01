import {
  Search,
  Bell,
  UserRound,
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
      {!isSidebarOpen && (
        <button
          className="mobile-menu-button"
          type="button"
          onClick={onMenuToggle}
          aria-label="فتح القائمة الرئيسية"
          aria-expanded={false}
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
          className="notification-button"
          type="button"
          aria-label="الإشعارات"
        >
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-profile">
          <UserRound size={23} />
          <div>
            <strong>الطالب</strong>
            <span>طالب جامعي</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;