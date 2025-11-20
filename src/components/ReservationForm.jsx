import React, { useState } from "react";
import "./ReservationForm.css";

function ReservationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.date || !form.time) {
      setMessage("Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(form);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    setMessage("Band qilindi! Tez orada siz bilan bog‘lanamiz.");
    setForm({ name: "", phone: "", date: "", time: "" });
  };

  return (
    <section id="reservation" className="reservation">
      <h2>Joy Band Qilish</h2>

      <form onSubmit={submitForm} className="reserve-form">
        <input
          type="text"
          name="name"
          placeholder="Ismingiz"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Telefon"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
        />

        <button type="submit">Band Qilish</button>
      </form>

      {message && <p className="success">{message}</p>}
    </section>
  );
}

export default ReservationForm;