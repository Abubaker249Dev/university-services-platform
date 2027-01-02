import {
  LayoutDashboard,
  GraduationCap,
  FilePlus2,
  ClipboardList,
  Bell,
  UserRound,
  Settings,
  LogOut,
  X,
} from "lucide-react";

import universityLogo from "../assets/university-logo.png";

const menuItems = [
  { label: "لوحة التحكم", icon: LayoutDashboard },
  { label: "الخدمات الجامعية", icon: GraduationCap },
  { label: "تقديم طلب جديد", icon: FilePlus2 },
  { label: "متابعة الطلبات", icon: ClipboardList },
  { label: "الإشعارات", icon: Bell },
  { label: "الملف الشخصي", icon: UserRound },
  { label: "الإعدادات", icon: Settings },
];

function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} aria-hidden="true" />
      )}

      <aside
        className={`sidebar ${isOpen ? "sidebar-visible" : ""}`}
        aria-label="القائمة الرئيسية"
      >
        <div className="sidebar-topbar">
          <div className="sidebar-brand">
            <img src={universityLogo} alt="شعار الجامعة" />

            <div className="sidebar-brand-text">
              <h2>بوابة الخدمات الجامعية</h2>
              <span>University Services Portal</span>
            </div>
          </div>

          <div className="sidebar-topbar-actions">
            <button
              className="sidebar-notification-button"
              type="button"
              onClick={() => onNavigate("الإشعارات")}
              aria-label="الإشعارات"
              title="الإشعارات"
            >
              <Bell size={20} />
              <span className="notification-dot" />
            </button>

            <button
              className="sidebar-close-button"
              type="button"
              onClick={onClose}
              aria-label="إغلاق القائمة"
              title="إغلاق القائمة"
            >
              <X size={21} />
            </button>
          </div>
        </div>

        <div className="sidebar-title">
          <h3>القائمة الرئيسية</h3>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`sidebar-link ${
                  activePage === item.label ? "active" : ""
                }`}
                type="button"
                onClick={() => onNavigate(item.label)}
                aria-current={activePage === item.label ? "page" : undefined}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-link logout-link" type="button">
            <LogOut size={20} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
