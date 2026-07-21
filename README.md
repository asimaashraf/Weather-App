# 🌤️ WeatherWise AI

> **Transforming real-time weather data into practical AI-powered recommendations for smarter everyday decisions.**

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript)
![OpenWeather API](https://img.shields.io/badge/OpenWeather-API-orange)
![Groq AI](https://img.shields.io/badge/Groq-AI-success)
![License](https://img.shields.io/badge/License-MIT-green)

</p>



# 📖 About

**WeatherWise AI** is a modern weather application built with **React.js**, **Vite**, **OpenWeather API**, and **Groq AI**.

Most weather applications only display raw weather information such as temperature, humidity, and wind speed. Users still have to decide what those values actually mean for their day.

WeatherWise AI solves this problem by combining live weather data with Artificial Intelligence to provide practical recommendations such as what to wear, whether to carry an umbrella, and how to stay comfortable and safe outdoors.



# 🎯 Problem It Solves

Many people quickly check the weather before leaving home but still ask questions like:

- What should I wear today?
- Do I need an umbrella?
- Should I stay hydrated because of the heat?
- Is it a good day for outdoor activities?

WeatherWise AI answers these questions automatically using AI-generated recommendations based on real-time weather conditions.

**Designed for:**

- Students
- Professionals
- Travelers
- Everyday users



# 🚀 Live Demo

### 🌐 Live Website

https://weather-app-nine-eta-48.vercel.app

### 💻 GitHub Repository

https://github.com/asimaashraf/WeatherWise-AI



# ✨ Features

## 🌦️ Weather Features

- Search weather for any city
- Real-time temperature
- Weather condition
- Humidity
- Wind speed
- Feels Like temperature
- Dynamic weather icons
- Responsive design
- Animated background

## 🤖 AI Features

Powered by **Groq AI**

The AI provides:

- 👕 Clothing advice
- 💧 Hydration recommendations
- ☀️ Sun & rain precautions
- ☂️ Umbrella recommendation
- Concise weather guidance
- Generate Again option



# 🧠 AI Feature

The application sends live weather data to **Groq AI** and requests personalized recommendations.

### AI Instructions

```text
You are an AI weather assistant.

Based on the provided weather data:

• Recommend suitable clothing.
• Suggest hydration tips.
• Mention weather precautions.
• Recommend whether an umbrella is needed.
• Keep the response concise, friendly, and practical.
```



# 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React.js |
| Build Tool | Vite |
| Language | JavaScript (ES6+) |
| Styling | CSS3 |
| Weather API | OpenWeather API |
| AI Provider | Groq AI |
| Hosting | Vercel |
| Version Control | Git & GitHub |


# 📸 Screenshots

## 🏠 Home Screen

![Home](Screenshots_Weather_AI/home.png)

## 🌤️ Weather Forecast

![Weather](Screenshots_Weather_AI/weather.png)

## 🤖 AI Weather Advice

![AI Advice](Screenshots_Weather_AI/ai-advice..png)



# ⚙️ How It Works

```text
User enters a city
        │
        ▼
OpenWeather API
        │
        ▼
Live Weather Data
        │
        ▼
Groq AI
        │
        ▼
Personalized AI Weather Advice
```



# 📂 Project Structure

```text
WeatherWise-AI
├── public/
├── Screenshots_Weather_AI/
│   ├── home.png
│   ├── weather.png
│   └── ai-advice.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── weather.jsx
│   │   └── weather.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── package.json
├── vite.config.js
└── README.md
```



# 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/asimaashraf/WeatherWise-AI.git


Move into the project

```bash
cd WeatherWise-AI
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
VITE_APP_ID=YOUR_OPENWEATHER_API_KEY
VITE_GROQ_API_KEY=YOUR_GROQ_API_KEY
```

Run the project

```bash
npm run dev
```

Build for production

```bash
npm run build
```



# 🔐 Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_APP_ID` | OpenWeather API Key |
| `VITE_GROQ_API_KEY` | Groq AI API Key |

> API keys are stored securely using Vercel Environment Variables and are never committed to GitHub.



# 🔮 Future Improvements

- 7-Day Forecast
- Hourly Forecast
- GPS Location Detection
- Air Quality Index
- Voice Search
- Weather Alerts
- Dark / Light Theme
- Multi-language Support


# 👩‍💻 Author

## Asima Ashraf

**Bachelor of Science in Computer Science (BSCS)**

University of Engineering and Technology (UET)

**GitHub**  
https://github.com/asimaashraf

**LinkedIn**  
https://www.linkedin.com/in/asima-ashraf-73729a32b/



# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

Your support motivates future improvements and open-source development.



<p align="center">

Made with ❤️ using React, Vite, OpenWeather API & Groq AI

</p>
