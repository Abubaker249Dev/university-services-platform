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
        <div
          className="sidebar-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isOpen ? "sidebar-visible" : ""}`}
      >

        {/* Sidebar Brand */}

        <div className="sidebar-brand">

          <img
            src={universityLogo}
            alt="شعار الجامعة"
          />

          <div className="sidebar-brand-text">
            <h2>بوابة الخدمات الجامعية</h2>
            <span>University Services Portal</span>
          </div>

          <button
            className="sidebar-notification-button"
            type="button"
            aria-label="الإشعارات"
          >
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>

        </div>

        {/* Sidebar Title and Close Button */}

        <div className="sidebar-title">

          <h3>القائمة الرئيسية</h3>

          <button
            className="sidebar-close-button"
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
          >
            <X size={21} />
          </button>

        </div>

        {/* Navigation Menu */}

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
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}

        <div className="sidebar-footer">
          <button
            className="sidebar-link logout-link"
            type="button"
          >
            <LogOut size={20} />
            <span>تسجيل الخروج</span>
          </button>
        </div>

      </aside>
    </>
  );
}

export default Sidebar;