import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SalonCategories from "../components/SalonCategories";
import Logo from "../components/Logo";
import Features from "../components/Features";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#080706] text-white">
      <Navbar />

      <Hero />

      <SalonCategories />

      {/* <Logo /> */}

      <Features />

      <Footer />
    </div>
  );
};

export default Home;
