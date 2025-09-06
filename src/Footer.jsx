import React from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-about">
          <h3>مطعم المذاق السعودي</h3>
          <p>أفضل الأطباق السعودية الأصيلة مع أجواء رائعة وخدمة ممتازة.</p>
        </div>

        <div className="footer-links">
          <h4>روابط سريعة</h4>
          <ul>
            <li><a href="#menu">المنيو</a></li>
            <li><a href="#about">عن المطعم</a></li>
            <li><a href="#reservation">حجز طاولة</a></li>
            <li><a href="#contact">تواصل</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>تواصل معنا</h4>
          <p><FaMapMarkerAlt /> شارع الملك عبدالعزيز، الرياض، السعودية</p>
          <p><FaPhoneAlt /> +966 50 123 4567</p>
          <p><FaEnvelope /> info@saudimazaq.com</p>

          <div className="footer-social">
            <a href="https://wa.me/966501234567" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
            <a href="https://www.instagram.com/yourpage" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://www.facebook.com/yourpage" target="_blank" rel="noreferrer"><FaFacebookF /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 مطعم المذاق السعودي. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
