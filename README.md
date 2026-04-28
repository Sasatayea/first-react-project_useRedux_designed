# 🎬 CineFlix - Premium Movie Management Platform

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![Redux](https://img.shields.io/badge/Redux-Toolkit-purple.svg)](https://redux-toolkit.js.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)](https://vitejs.dev/)
[![MUI](https://img.shields.io/badge/MUI-9-007FFF.svg)](https://mui.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

CineFlix is a high-end, production-grade movie application designed for cinematic exploration and seamless content management. It combines a premium visual experience with robust state management and a simulated backend for real-time data persistence.

---

## 🌟 Project Overview

CineFlix is more than just a movie list; it's a comprehensive platform for movie enthusiasts. It solves the problem of organizing and discovering cinematic content by providing a sleek, responsive interface where users can browse, search, and manage their favorite films. The project serves as a showcase of modern web development practices, featuring:

- **State-of-the-art UI/UX**: Cinematic animations and responsive layouts.
- **Robust State Management**: Centralized data flow using Redux Toolkit.
- **Dynamic Content**: Live CRUD operations via a custom Vite middleware.
- **Global Reach**: Full multi-language support (English/Arabic).

---

## ✨ Key Features

- **📽️ Dynamic Movie Catalog**: Browse a rich collection of movies with high-quality posters and metadata.
- **🔍 Advanced Search**: Instantly find movies by title using the global search functionality.
- **❤️ Favorites System**: Persist your preferred movies in a dedicated favorites list.
- **🛠️ CRUD Operations**: 
  - **Add**: Integrate new movies into the catalog.
  - **Edit**: Update existing movie details through a premium modal interface.
  - **Delete**: Remove movies from the local database.
- **🌍 Multi-language Support**: Seamless toggle between LTR (English) and RTL (Arabic) layouts.
- **🎭 Cinematic Animations**: Smooth page transitions and micro-interactions powered by Framer Motion.
- **📱 Fully Responsive**: Optimized for everything from mobile screens to ultra-wide monitors.
- **🔐 User Flow**: Includes dedicated Login and Registration pages for a complete user experience.

---

## 🛠️ Technologies Used

### Core Stack
- **React 19**: The foundation for a modern, component-based UI.
- **Redux Toolkit**: Efficient and predictable state management.
- **React Router DOM v7**: Declarative routing for a seamless SPA experience.
- **Vite**: Ultra-fast build tool and development server.

### UI & Styling
- **Material UI (MUI) v9**: Premium component library for high-end aesthetics.
- **Bootstrap 5**: Robust grid system and utility classes.
- **Framer Motion**: Powerful animation engine for cinematic effects.
- **Vanilla CSS**: Custom styling for unique brand identity.

### Tools & Utilities
- **i18next**: Professional internationalization framework.
- **Axios**: Clean API request handling.
- **UUID**: Secure unique identifier generation.
- **Vite Middleware**: Custom server-side logic for local data persistence.

---

## 🚀 Installation Guide

Follow these steps to get the project running on your local machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sasatayea/first-react-project_useRedux_designed.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd first-react-project_useRedux_designed
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to experience CineFlix.

---

## 📂 Project Structure

```text
src/
├── assets/             # Static assets (images, icons, etc.)
├── components/         # Reusable UI components (Navbar, Footer, Modals)
├── data/               # Local JSON database (movies.json)
├── languages/          # Translation files (en, ar)
├── pages/              # Main application views (Home, MovieDetails, Favorites)
├── redux/              # Store configuration and state slices
├── i18n.js             # Internationalization setup
├── App.jsx             # Root component & Routing
└── main.jsx            # Application entry point
```

---

## 📖 Usage Instructions

- **Browsing**: Scroll through the Home page to explore the latest movies.
- **Details**: Click on any movie card to view detailed information, ratings, and plot summaries.
- **Managing Favorites**: Click the heart icon ❤️ on any movie card to add it to your collection.
- **Editing Content**: Hover over a movie card to reveal the Edit icon ✏️. This opens a modal where you can modify title, year, and description.
- **Language Switch**: Use the global toggle in the Navbar to switch between English and Arabic.

---

## 🔌 API Overview

The project implements a custom **Vite Middleware** that intercepts requests to simulate a real backend. Data is persisted directly to `src/data/movies.json`.

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/movies` | `GET` | Fetch the entire movie collection |
| `/api/movies/:id` | `GET` | Get details for a specific movie |
| `/api/movies/:id` | `PUT` | Update details for an existing movie |
| `/api/movies/:id` | `DELETE` | Remove a movie from the collection |

---

## 🔮 Future Improvements

- [ ] **Dark/Light Mode**: Implementation of a comprehensive theme switcher.
- [ ] **User Profile**: Personalized dashboard for registered users.
- [ ] **Real Backend Integration**: Migration from JSON middleware to a Node.js/Express or Spring Boot API.
- [ ] **Advanced Filtering**: Filter movies by genre, rating, and release decade.
- [ ] **Infinite Scroll**: Optimization for very large movie catalogs.

---

Developed with ❤️ by the CineFlix Team.
