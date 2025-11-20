import React from "react";
import "./Menu.css";

function Menu() {
  const foods = [
    { name: "Osh", price: "35 000" },
    { name: "Shashlik", price: "22 000" },
    { name: "Lag'mon", price: "28 000" },
    { name: "Manti", price: "18 000" },
  ];

  return (
    <section id="menu" className="menu">
      <h2>Menyular</h2>
      <div className="menu-list">
        {foods.map((food, index) => (
          <div className="menu-item" key={index}>
            <h3>{food.name}</h3>
            <p>{food.price} so'm</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
