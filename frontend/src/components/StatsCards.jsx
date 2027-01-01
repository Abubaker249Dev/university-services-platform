import {
  FileText,
  Clock3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const statistics = [
  {
    title: "إجمالي الطلبات",
    value: "12",
    description: "جميع الطلبات المقدمة",
    icon: FileText,
    color: "blue",
  },
  {
    title: "قيد المعالجة",
    value: "4",
    description: "طلبات تحت المراجعة",
    icon: Clock3,
    color: "orange",
  },
  {
    title: "الطلبات المكتملة",
    value: "7",
    description: "طلبات تم إنجازها",
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "تحتاج إلى إجراء",
    value: "1",
    description: "طلبات تحتاج إلى متابعة",
    icon: AlertCircle,
    color: "red",
  },
];

function StatsCards() {
  return (
    <section className="stats-section">
      <div className="section-heading">
        <h2>ملخص الطلبات</h2>
        <p>نظرة عامة على حالة طلباتك الجامعية</p>
      </div>

      <div className="stats-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={item.title}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <div className="stat-info">
                <span>{item.title}</span>
                <strong>{item.value}</strong>
                <small>{item.description}</small>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default StatsCards;