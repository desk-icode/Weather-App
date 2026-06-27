# 🌦️ Weather Dashboard

A modern Weather Dashboard built with **React + Vite** that allows users to search weather information for any city and view current weather conditions along with forecasts.

This project is designed as an **internship collaboration project** to help interns gain real-world experience with:

* Git & GitHub
* Cloning repositories
* Creating branches
* Working with React components
* API Integration
* Raising Pull Requests (PRs)
* Code Reviews
* Team Collaboration

---

## 🚀 Features

* 🔍 Search weather by city name
* 🌡️ View current temperature
* 💧 View humidity
* 🌬️ View wind speed
* 📅 View weather forecast
* ⏳ Loading state handling
* ❌ Error handling for invalid cities
* 📱 Responsive UI
* ⚛️ Built using React Hooks

---

## 🛠️ Tech Stack

* React
* Vite
* JavaScript (ES6+)
* CSS3
* OpenWeather API
* Git & GitHub

---

## 📂 Project Structure

```text
weather-dashboard/
│
├── public/
│
├── src/
│
├── components/
│   ├── Header/
│   ├── SearchBar/
│   ├── WeatherCard/
│   ├── Forecast/
│   ├── Loader/
│   └── ErrorMessage/
│
├── hooks/
│   └── useWeather.js
│
├── services/
│   └── weatherService.js
│
├── pages/
│   ├── Home.jsx
│   └── Home.css
│
├── App.jsx
├── main.jsx
├── index.css
│
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/weather-dashboard.git
cd weather-dashboard
```

### Install Dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file in the project root.

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

### Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## 🔑 Getting OpenWeather API Key

1. Create an account on OpenWeather.
2. Generate an API key.
3. Create a `.env` file.
4. Add your API key:

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

---

## 📸 Application Flow

```text
User enters city
        ↓
Search button clicked
        ↓
API request sent
        ↓
Weather data received
        ↓
Display weather card
        ↓
Display forecast
```

---

## 🌱 Git Workflow for Interns

### Step 1: Fork Repository

Fork this repository into your GitHub account.

### Step 2: Clone Repository

```bash
git clone https://github.com/your-username/weather-dashboard.git
```

### Step 3: Create Branch

```bash
git checkout -b feature/your-feature-name
```

Example:

```bash
git checkout -b feature/dark-mode
```

### Step 4: Make Changes

Implement your feature.

### Step 5: Commit Changes

```bash
git add .
git commit -m "Added dark mode feature"
```

### Step 6: Push Changes

```bash
git push origin feature/dark-mode
```

### Step 7: Raise Pull Request

Open GitHub and create a Pull Request to the `main` branch.

---


## 📋 Contribution Guidelines

* Follow proper folder structure.
* Write clean and readable code.
* Use meaningful commit messages.
* Create separate branches for every feature.
* Test before creating a Pull Request.
* Do not push directly to the `main` branch.

---
## 📸 Screenshots

Add your application screenshots inside the `screenshots/` folder:

