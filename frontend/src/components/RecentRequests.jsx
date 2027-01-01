import { Eye, FileText, CalendarDays, Hash } from "lucide-react";
import { requests } from "../data/data";

function normalizeArabicText(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

function RecentRequests({ searchQuery = "" }) {
  const normalizedQuery = normalizeArabicText(searchQuery);

  const filteredRequests = requests.filter((request) => {
    return (
      normalizeArabicText(request.id).includes(normalizedQuery) ||
      normalizeArabicText(request.service).includes(normalizedQuery) ||
      normalizeArabicText(request.date).includes(normalizedQuery) ||
      normalizeArabicText(request.status).includes(normalizedQuery)
    );
  });

  return (
    <section className="recent-requests-section">
      <div className="section-heading">
        <div>
          <h2>الطلبات الأخيرة</h2>
          <p>تابع حالة أحدث طلباتك الجامعية</p>
        </div>
      </div>

      <div className="requests-container">
        {filteredRequests.length > 0 ? (
          <>
            {/* Desktop and Tablet Table */}
            <div className="requests-table-wrapper">
              <table className="requests-table">
                <thead>
                  <tr>
                    <th>رقم الطلب</th>
                    <th>الخدمة</th>
                    <th>تاريخ التقديم</th>
                    <th>حالة الطلب</th>
                    <th>التفاصيل</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRequests.map((request) => (
                    <tr key={request.id}>
                      <td className="request-id">{request.id}</td>

                      <td>
                        <div className="request-service">
                          <FileText size={18} />
                          <span>{request.service}</span>
                        </div>
                      </td>

                      <td>{request.date}</td>

                      <td>
                        <span
                          className={`request-status ${request.statusType}`}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="request-view-button"
                          aria-label={`عرض تفاصيل الطلب ${request.id}`}
                        >
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Request Cards */}
            <div className="requests-mobile-list">
              {filteredRequests.map((request) => (
                <article className="request-mobile-card" key={request.id}>
                  <div className="request-mobile-top">
                    <div className="request-mobile-number">
                      <Hash size={15} />
                      <span>{request.id}</span>
                    </div>

                    <span
                      className={`request-status ${request.statusType}`}
                    >
                      {request.status}
                    </span>
                  </div>

                  <div className="request-mobile-service">
                    <FileText size={19} />
                    <span>{request.service}</span>
                  </div>

                  <div className="request-mobile-bottom">
                    <div className="request-mobile-date">
                      <CalendarDays size={16} />
                      <span>{request.date}</span>
                    </div>

                    <button
                      type="button"
                      className="request-view-button"
                      aria-label={`عرض تفاصيل الطلب ${request.id}`}
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="search-empty-state">
            لا توجد طلبات تطابق بحثك.
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentRequests;