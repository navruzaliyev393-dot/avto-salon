import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import ReservationForm from "./components/ReservationForm";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <Hero />
      <Menu />
      <Gallery />
      <ReservationForm />
      <Footer />
    </div>
  );
}

export default App;
