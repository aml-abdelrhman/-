import React, { useState } from "react";
import "./Reservation.css";

function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    people: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`شكرًا ${formData.name}، تم استلام حجزك!`);
    setFormData({ name: "", email: "", phone: "", date: "", time: "", people: 1 });
  };

  return (
    <section className="reservation"  id="reservation">
      <div className="container">
        <h2>احجز طاولتك</h2>
        <form onSubmit={handleSubmit} className="reservation-form">
          <input
            type="text"
            name="name"
            placeholder="الاسم الكامل"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="البريد الإلكتروني"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="رقم الجوال"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="people"
            placeholder=" عدد الأشخاص"
            min="1"
            value={formData.people}
            onChange={handleChange}
            required
          />
          <button type="submit">احجز الآن</button>
        </form>
      </div>
    </section>
  );
}

export default Reservation;
