import React, { useState } from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import emailjs from '@emailjs/browser';
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if(name === "message" && value.length > 300) return; // الحد الأقصى 300 حرف
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      "service_gwgpibp",     
      "template_33hbt8c",     
      formData,
      "uLdUc3VE0kQDYBMZZ"   
      )
    
    .then(() => {
      alert(`شكراً ${formData.name}, تم إرسال رسالتك!`);
      setFormData({ name: "", email: "", message: "" });
    })
    .catch((error) => {
      alert("حدث خطأ، يرجى المحاولة لاحقاً.");
      console.error(error);
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2>تواصل معنا</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="اسمك"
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
          <textarea
            name="message"
            placeholder="اكتب رسالتك هنا (حتى 300 حرف)"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <div className="char-count">{formData.message.length}/300</div>
          <button type="submit">إرسال</button>
        </form>

        <div className="contact-icons">
          <a href="https://wa.me/966501234567" target="_blank" rel="noreferrer">
            <FaWhatsapp />
          </a>
          <a href="https://www.instagram.com/yourpage" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://www.facebook.com/yourpage" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
        </div>
      </div>
    </section>
  );
}
