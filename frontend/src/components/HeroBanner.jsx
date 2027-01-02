import campusBuilding from "../assets/campus-building.jpg";

function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-banner-image">
        <img src={campusBuilding} alt="مبنى الجامعة" />
      </div>

      <div className="hero-banner-content">
        <span className="hero-label">جامعة العلوم و التقانة  </span>

        <h1>مرحباً بك في منصتك للخدمات</h1>

        <p>
          يمكنك الوصول إلى خدماتك الجامعية وتقديم طلباتك ومتابعتها بسهولة من
          مكان واحد.
        </p>
      </div>
    </section>
  );
}

export default HeroBanner;
