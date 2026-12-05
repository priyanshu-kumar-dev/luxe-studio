# LUXE Studio

A multi-page salon, grooming, and spa web application built with **React**, **Vite**, **Tailwind CSS**, and **React Router** (`react-router-dom`), styled around a dark obsidian (`#0b0a09` / `#090807`) and champagne gold (`#d4af6a` / `#e8cc99`) theme with `₹` pricing and `lucide-react` icons.

Designed for campus and local visitors to explore services, book appointments, check studio information and directions, and navigate across pages smoothly.

---

## Pages & Routes (`AppRoutes.jsx`)

- **`/` (`Home.jsx`):** Hero showcase, studio timings, featured/signature grooming & spa packages, and quick navigation to services and booking.
- **`/men` (`Men.jsx`):** Men's grooming services with category filtering, pricing in `₹`, duration details, image fallback handling, and booking navigation.
- **`/women` (`Women.jsx`):** Women's styling, skin, and spa services with category filtering, pricing in `₹`, duration details, image fallback handling, and booking navigation.
- **`/services` (`Services.jsx`):** Combined or general services overview page.
- **`/booking` (`Booking.jsx`):** Appointment booking form with service selection, date and time slot selection, guest contact details, booking reference generation (`LX-XXXXXX`), and `localStorage` persistence.
- **`/about` (`About.jsx`):** Brand story, studio standards, and campus salon overview.
- **`/contact` (`Contact.jsx`):** Contact inquiry form (`localStorage` saved), studio contact details (address, phone, email, opening hours) with copy actions, and Google Maps link.
- **`/login` & `/signup` (`Login.jsx`, `Signup.jsx`):** User sign-in and account registration views.

---

## Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS
- **Routing:** `react-router-dom`
- **Icons:** `lucide-react`

---

## Folder Structure

```text
src/
├── assets/
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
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
