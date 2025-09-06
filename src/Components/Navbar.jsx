import React, { useState } from "react";
import "./Navbar.css";
import { FaWhatsapp } from "react-icons/fa";

function OrderModal({ isOpen, onClose }) {
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        {!success ? (
          <>
            <h2>نموذج الطلب</h2>
            <form onSubmit={handleSubmit}>
              <label>
                الاسم:
                <input type="text" name="name" required />
              </label>
              <label>
                رقم الهاتف:
                <input type="tel" name="phone" required />
              </label>
              <label>
                الطلب:
                <textarea name="order" required></textarea>
              </label>
              <button type="submit" className="btn btn-primary block">
                إرسال الطلب
              </button>
            </form>
          </>
        ) : (
          <h2 style={{ textAlign: "center", color: "green" }}>
            تم إرسال الطلب بنجاح
          </h2>
        )}
        <button
          className="close-btn block"
          onClick={() => {
            setSuccess(false);
            onClose();
          }}
        >
          إغلاق
        </button>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const navLinks = [
    { href: "#menu", label: "المنيو" },
    { href: "#about", label: "عن المطعم" },
    { href: "#reservation", label: "حجز طاولة" },
    { href: "#contact", label: "تواصل" },
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#" className="logo">
          <span className="logo-mark">م</span>
          <span className="logo-text">مطعم المذاق السعودي</span>
        </a>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            اطلب الآن
          </button>

          <a
            className="btn btn-ghost"
            href="https://wa.me/966501234567"
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp className="wh-icon" />
            <span className="wh-text">واتساب</span>
          </a>

          <button className={`hamburger ${open ? "is-active" : ""}`} onClick={() => setOpen(!open)}>
            <span className="hamburger-box">
              <span className="hamburger-inner" />
            </span>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? "show" : ""}`} aria-hidden={!open}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}

        <div className="mobile-actions">
          <button className="btn btn-primary block" onClick={() => setModalOpen(true)}>
            اطلب الآن
          </button>
          <a
            className="btn btn-ghost block"
            href="https://wa.me/966501234567"
            target="_blank"
            rel="noreferrer"
          >
            واتساب
          </a>
        </div>
      </div>

      <OrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </header>
  );
}
