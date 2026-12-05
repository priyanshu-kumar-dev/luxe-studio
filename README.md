# LUXE Studio

A multi-page salon and grooming web application built with **React**, **Tailwind CSS**, and **React Router**, styled around a dark obsidian (`#0b0a09` / `#090807`) and champagne gold (`#d4af6a` / `#E8CC99`) editorial palette.

Designed for campus and local clients to browse grooming and skincare services, submit appointment requests, and reach the studio with clear location and contact details.

---

## Key Features

- **Service Catalogs (`Men.jsx`, `Women.jsx`, `Services.jsx`):** Category filtering, pricing in `₹`, estimated service durations, and image fallback handling (`FALLBACK_IMAGE`).
- **Appointment Booking (`Booking.jsx`):** Service pre-selection, date and time slot selection, guest contact fields, reference ID generation (`LX-XXXXXX`), and `localStorage` persistence.
- **Contact & Campus Directions (`Contact.jsx`):** Inquiry form (name, phone, email, topic, message) with `localStorage` saving, studio contact details with copy actions, opening hours, and Google Maps link.
- **Brand Story & Navigation (`Home.jsx`, `About.jsx`, `Navbar.jsx`, `Footer.jsx`):** Multi-page client-side routing via `react-router-dom`.

---

## Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS
- **Routing:** `react-router-dom`
- **Icons:** `lucide-react`

---

## Project Structure

```text
src/
├── assets/
│   └── hero.png
├── components/
│   ├── Features.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Logo.jsx
│   ├── Navbar.jsx
│   └── SalonCategories.jsx
├── data/
├── pages/
│   ├── About.jsx
│   ├── Booking.jsx
│   ├── Contact.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Men.jsx
│   ├── Services.jsx
│   ├── Signup.jsx
│   └── Women.jsx
├── routes/
│   └── AppRoutes.jsx
├── App.css
├── App.jsx
├── index.css
└── main.jsx
