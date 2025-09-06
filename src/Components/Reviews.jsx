import React, { useRef } from "react";
import { FaUserCircle, FaUserAlt, FaUserTie, FaUserFriends, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Reviews.css";

export default function Reviews() {
  const sliderRef = useRef(null);

  const reviews = [
    { name: "أحمد علي", text: "التجربة كانت رائعة! الأكل شيق والخدمة ممتازة.", icon: <FaUserCircle size={60} color="#4caf50" />, rating: 5 },
    { name: "سارة محمد", text: "الأجواء جميلة ومكان مناسب للعائلات والأصدقاء.", icon: <FaUserAlt size={60} color="#ff7f50" />, rating: 4 },
    { name: "خالد فهد", text: "أنصح الجميع بزيارة هذا المطعم، تجربة لا تُنسى.", icon: <FaUserTie size={60} color="#1e90ff" />, rating: 5 },
    { name: "ليلى حسين", text: "الخدمة سريعة والطعام لذيذ جدًا.", icon: <FaUserFriends size={60} color="#ff69b4" />, rating: 4 },
    { name: "محمد عبد الله", text: "الأكل شيق والخدمة رائعة.", icon: <FaUserCircle size={60} color="#ffa500" />, rating: 5 },
    { name: "أنس الحربي", text: "أجواء رائعة ومكان مميز، أنصح بزيارته.", icon: <FaUserAlt size={60} color="#00bfff" />, rating: 4 },
    { name: "فاطمة سالم", text: "الخدمة ممتازة والطعام لذيذ جدًا، تجربة ممتعة.", icon: <FaUserTie size={60} color="#32cd32" />, rating: 5 },
    { name: "يوسف محمد", text: "الأجواء رائعة والطعام ممتاز، سأعود مرة أخرى.", icon: <FaUserFriends size={60} color="#ff1493" />, rating: 4 },
  ];

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <section className="reviews">
      <div className="container">
        <h2>آراء الزبائن</h2>

        <div className="reviews-wrapper">
          <button className="scroll-btn left" onClick={scrollLeft}>
            <FaChevronLeft />
          </button>

          <div className="reviews-slider" ref={sliderRef}>
            {reviews.map((review, index) => (
              <div key={index} className="review-card">
                {review.icon}
                <h3>{review.name}</h3>
                <div className="rating">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <FaStar key={i} color="#f4c150" />
                  ))}
                </div>
                <p>{review.text}</p>
              </div>
            ))}
          </div>

          <button className="scroll-btn right" onClick={scrollRight}>
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
