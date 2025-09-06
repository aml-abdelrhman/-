import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>مطعم المذاق السعودي</h1>
          <p>أشهى المأكولات السعودية الأصيلة بطابع عصري</p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">تصفح المنيو</a>
            <a href="#reservation" className="btn btn-ghost">احجز طاولة</a>
          </div>
        </div>
      </div>
    </section>
  );
}
