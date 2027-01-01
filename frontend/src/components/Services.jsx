import { services } from "../data/data";

function normalizeArabicText(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

function Services({ searchQuery = "" }) {
  const normalizedQuery = normalizeArabicText(searchQuery);

  const filteredServices = services.filter((service) => {
    return (
      normalizeArabicText(service.title).includes(normalizedQuery) ||
      normalizeArabicText(service.description).includes(normalizedQuery)
    );
  });

  return (
    <section className="services-section">
      <div className="section-heading">
        <div>
          <h2>الخدمات الجامعية</h2>
          <p>اختر الخدمة التي تريد تقديم طلب بشأنها</p>
        </div>
      </div>

      {filteredServices.length > 0 ? (
        <div className="services-grid">
          {filteredServices.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>
                <div className={`service-icon ${service.color}`}>
                  <Icon size={24} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <button type="button" className="service-button">
                  تقديم طلب
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="search-empty-state">
          لا توجد خدمات تطابق بحثك.
        </div>
      )}
    </section>
  );
}

export default Services;