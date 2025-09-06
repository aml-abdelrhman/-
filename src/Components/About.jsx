import React from "react";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container about-container">
        <div className="about-image">
          <img 
            src="https://media.istockphoto.com/id/2197937269/photo/smiling-waiter-serving-coffee-to-customers-at-cafe.jpg?s=612x612&w=0&k=20&c=XMD5mzCKP4PbWHCO2ZEj-7n8YVjJbTKWkJ5CyCCr-ZI=" 
            alt="مطعم المذاق السعودي" 
          />
        </div>

        <div className="about-content">
          <h2>عن مطعم المذاق السعودي</h2>
          <p>
            في مطعم المذاق السعودي نوفر لزوارنا قائمة غنية تضم أشهى الأطباق السعودية المتنوعة التي تلبي جميع الأذواق. سواء كنت مع العائلة أو الأصدقاء، ستجد أجواء مميزة تجمع بين الراحة والخصوصية مع خيارات متعددة تناسب الجميع.          </p>
          <p>
            نسعى دائماً لإرضاء عملائنا من خلال تقديم تجربة مميزة،
            تجمع بين الطعم الأصيل والخدمة الراقية والجو السعودي الفريد.
          </p>

          <a href="#reservation" className="btn btn-primary">احجز طاولتك الآن</a>
        </div>
      </div>
    </section>
  );
}
