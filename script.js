const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
cityName.textContent = "Bhopal";
console.log("cityInput:", cityInput);
console.log("searchBtn:", searchBtn);
console.log("cityName:", cityName);
console.log("temperature:", temperature);
console.log("description:", description);
console.log("humidity:", humidity);
console.log("wind:", wind);
console.log({
    cityInput,
    searchBtn,
    cityName,
    temperature,
    description,
    humidity,
    wind
});

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {
        description.textContent = "Loading weather...";

        // Step 1: Get city coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const location = geoData.results[0];

        // Step 2: Get weather data
const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather data unavailable");
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        // Step 3: Display weather
        cityName.textContent = location.name;
        temperature.textContent = current.temperature_2m + "°C";
        humidity.textContent = current.relative_humidity_2m + "%";
        wind.textContent = current.wind_speed_10m + " km/h";
       const weatherConditions = {
    0: "Clear Sky ☀️",
    1: "Mainly Clear 🌤️",
    2: "Partly Cloudy ⛅",
    3: "Overcast ☁️",
    45: "Fog 🌫️",
    48: "Rime Fog 🌫️",
    51: "Light Drizzle 🌦️",
    61: "Light Rain 🌧️",
    63: "Moderate Rain 🌧️",
    65: "Heavy Rain 🌧️",
    71: "Light Snow ❄️",
    80: "Rain Showers 🌦️",
    95: "Thunderstorm ⛈️"
};

description.textContent =
weatherConditions[current.weather_code] ||
"Weather information unavailable";
// Step 4: Get 5-day forecast

const forecastURL =
`https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=5`;

const forecastResponse = await fetch(forecastURL);

if (!forecastResponse.ok) {
    throw new Error("Forecast data unavailable");
}

const forecastData = await forecastResponse.json();

const forecastDiv = document.getElementById("forecast");

forecastDiv.innerHTML = "";

for (let i = 0; i < 5; i++) {
    forecastDiv.innerHTML += `
        <div class="forecast-day">
            <h3>${forecastData.daily.time[i]}</h3>
            <p>Max: ${forecastData.daily.temperature_2m_max[i]}°C</p>
            <p>Min: ${forecastData.daily.temperature_2m_min[i]}°C</p>
        </div>
    `;
}

    } catch (error) {
        console.error(error);
        alert(error.message);
        description.textContent = "Unable to load weather";
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});