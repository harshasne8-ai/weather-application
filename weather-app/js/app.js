const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const message = document.getElementById("message");

const weatherDescriptions = {
  0: ["Clear sky", "☀️"], 1: ["Mainly clear", "🌤️"], 2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"], 45: ["Fog", "🌫️"], 48: ["Rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"], 53: ["Drizzle", "🌦️"], 55: ["Heavy drizzle", "🌧️"],
  61: ["Light rain", "🌦️"], 63: ["Rain", "🌧️"], 65: ["Heavy rain", "🌧️"],
  71: ["Light snow", "🌨️"], 73: ["Snow", "🌨️"], 75: ["Heavy snow", "❄️"],
  80: ["Rain showers", "🌦️"], 81: ["Showers", "🌧️"], 82: ["Heavy showers", "⛈️"],
  95: ["Thunderstorm", "⛈️"], 96: ["Thunderstorm with hail", "⛈️"], 99: ["Severe thunderstorm", "⛈️"]
};

function getWeatherInfo(code) {
  return weatherDescriptions[code] || ["Unknown conditions", "🌡️"];
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function formatDay(dateString, index) {
  if (index === 0) return "Today";
  return new Date(`${dateString}T12:00:00`).toLocaleDateString("en-US", { weekday: "short" });
}

async function loadWeather(city) {
  searchButton.disabled = true;
  searchButton.textContent = "Loading...";
  showMessage("Finding weather for " + city + "...");

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) throw new Error("Could not connect to the location service.");
    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Check the spelling and try again.");
    }

    const place = geoData.results[0];
    const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
    weatherUrl.search = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min",
      timezone: "auto",
      forecast_days: "5"
    });

    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error("Could not load weather data. Please try again.");
    const data = await weatherResponse.json();
    displayWeather(place, data);
    showMessage(`Weather updated for ${place.name}${place.country ? ", " + place.country : ""}.`);
  } catch (error) {
    showMessage(error.message || "Something went wrong. Please try again.", true);
  } finally {
    searchButton.disabled = false;
    searchButton.innerHTML = 'Search <span aria-hidden="true">→</span>';
  }
}

function displayWeather(place, data) {
  const current = data.current;
  const info = getWeatherInfo(current.weather_code);
  const location = [place.name, place.admin1, place.country].filter(Boolean).join(", ");

  document.getElementById("city-name").textContent = location;
  document.getElementById("today-date").textContent = new Date(current.time).toLocaleString("en-US", {
    weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit"
  });
  document.getElementById("weather-icon").textContent = current.is_day ? info[1] : (current.weather_code === 0 ? "🌙" : info[1]);
  document.getElementById("temperature").textContent = Math.round(current.temperature_2m);
  document.getElementById("condition").textContent = info[0];
  document.getElementById("feels-like").textContent = `${Math.round(current.apparent_temperature)}°C`;
  document.getElementById("humidity").textContent = `${current.relative_humidity_2m}%`;
  document.getElementById("wind").textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  document.getElementById("pressure").textContent = `${Math.round(current.surface_pressure)} hPa`;

  const forecastGrid = document.getElementById("forecast-grid");
  forecastGrid.innerHTML = "";
  data.daily.time.forEach((date, index) => {
    const dayInfo = getWeatherInfo(data.daily.weather_code[index]);
    const card = document.createElement("article");
    card.className = "forecast-day";
    card.innerHTML = `
      <div class="day">${formatDay(date, index)}</div>
      <div class="icon" aria-label="${dayInfo[0]}">${dayInfo[1]}</div>
      <div class="temps">${Math.round(data.daily.temperature_2m_max[index])}° <span class="low">${Math.round(data.daily.temperature_2m_min[index])}°</span></div>
    `;
    forecastGrid.appendChild(card);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) loadWeather(city);
});

document.getElementById("today-date").textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long", day: "numeric", month: "long"
});
loadWeather(cityInput.value.trim());
