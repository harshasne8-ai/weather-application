# WeatherNow - Weather Application

A beginner-friendly weather application built using **HTML, CSS and JavaScript**.

## Features
- Search for a city anywhere in the world.
- Display current temperature and weather condition.
- Show feels-like temperature, humidity, wind speed and pressure.
- Display a 5-day weather forecast.
- Responsive layout for mobile and desktop.
- Uses the free Open-Meteo API. No API key is required.

## Project structure

```text
weather-app/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Run the application
1. Extract the ZIP file.
2. Open the `weather-app` folder in Visual Studio Code.
3. Install the **Live Server** extension if you do not already have it.
4. Right-click `index.html` and select **Open with Live Server**.
5. Search for a city, such as Chennai, Mumbai or London.

An internet connection is required because the app retrieves live data from Open-Meteo.

## Technologies used
- HTML5
- CSS3
- JavaScript (Fetch API)
- Open-Meteo Geocoding API
- Open-Meteo Forecast API

## Create your first Git repository

Open the VS Code terminal inside the extracted `weather-app` folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Weather application"
```

Then create an empty repository on GitHub. Copy its repository URL and run:

```bash
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

## Weather data
Weather information is provided by [Open-Meteo](https://open-meteo.com/).
