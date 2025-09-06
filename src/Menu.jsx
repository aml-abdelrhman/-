import React from "react";
import "./Menu.css";

export default function Menu() {
  const categories = [
    {
      title: "المقبلات",
      items: [
        { name: "سمبوسة لحم", price: "15 ر.س" },
        { name: "سمبوسة جبن", price: "14 ر.س" },
        { name: "حمص بالطحينة", price: "12 ر.س" },
        { name: "متبل باذنجان", price: "12 ر.س" },
        { name: "ورق عنب", price: "18 ر.س" },
        { name: "سلطة خضراء", price: "10 ر.س" },
        { name: "سلطة تبولة", price: "14 ر.س" },
        { name: "بطاطس مقلية", price: "9 ر.س" },
      ],
    },
    {
      title: "الشوربات",
      items: [
        { name: "شوربة عدس", price: "12 ر.س" },
        { name: "شوربة دجاج بالكريمة", price: "15 ر.س" },
        { name: "شوربة فطر", price: "14 ر.س" },
        { name: "شوربة حريرة", price: "16 ر.س" },
      ],
    },
    {
      title: "الأطباق الرئيسية",
      items: [
        { name: "كبسة لحم", price: "45 ر.س" },
        { name: "كبسة دجاج", price: "40 ر.س" },
        { name: "مندي لحم", price: "50 ر.س" },
        { name: "مندي دجاج", price: "42 ر.س" },
        { name: "مضغوط لحم", price: "48 ر.س" },
        { name: "مضغوط دجاج", price: "40 ر.س" },
        { name: "جريش", price: "30 ر.س" },
        { name: "قرصان", price: "28 ر.س" },
        { name: "مقلوبة", price: "35 ر.س" },
      ],
    },
    {
      title: "المشويات",
      items: [
        { name: "كباب لحم", price: "38 ر.س" },
        { name: "شيش طاووق", price: "36 ر.س" },
        { name: "مشاوي مشكلة", price: "55 ر.س" },
        { name: "ريش غنم", price: "65 ر.س" },
        { name: "دجاج على الفحم", price: "40 ر.س" },
        { name: "همبرجر لحم", price: "32 ر.س" },
      ],
    },
    {
      title: "المشروبات",
      items: [
        { name: "شاي كرك", price: "8 ر.س" },
        { name: "شاي نعناع", price: "7 ر.س" },
        { name: "قهوة عربية", price: "12 ر.س" },
        { name: "قهوة تركية", price: "10 ر.س" },
        { name: "عصير برتقال طازج", price: "14 ر.س" },
        { name: "عصير رمان", price: "16 ر.س" },
        { name: "مياه معدنية", price: "4 ر.س" },
      ],
    },
    {
      title: "الحلويات",
      items: [
        { name: "لقيمات بالعسل", price: "15 ر.س" },
        { name: "كنافة بالقشطة", price: "18 ر.س" },
        { name: "بسبوسة", price: "14 ر.س" },
        { name: "أم علي", price: "16 ر.س" },
        { name: "تمر محشي", price: "12 ر.س" },
        { name: "مهلبية", price: "10 ر.س" },
      ],
    },
    {
  title: "الأطباق البحرية",
  items: [
    { name: "سمك شعور مشوي", price: "55 ر.س" },
    { name: "فيليه هامور بالليمون", price: "60 ر.س" },
    { name: "روبيان جامبو مقلي", price: "75 ر.س" },
    { name: "كبسة روبيان", price: "65 ر.س" },
    { name: "شوربة سي فود", price: "45 ر.س" },
  ],
},
{
  title: "المشروبات الباردة والعصائر",
  items: [
    { name: "عصير برتقال طبيعي", price: "15 ر.س" },
    { name: "عصير رمان", price: "18 ر.س" },
    { name: "عصير مانجو", price: "17 ر.س" },
    { name: "ليمون بالنعناع", price: "16 ر.س" },
    { name: "كوكتيل فواكه", price: "22 ر.س" },
  ],
},

  ];


  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <h2 className="section-title">قائمة الطعام</h2>
        <p className="section-subtitle">استمتع بأشهى الأكلات السعودية الأصيلة</p>

        <div className="menu-grid">
          {categories.map((cat, index) => (
            <div key={index} className="menu-category">
              <h3 className="category-title">{cat.title}</h3>
              <ul className="menu-list">
                {cat.items.map((item, i) => (
                  <li key={i} className="menu-item">
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
