const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const errorMessage = document.getElementById("errorMessage");

const weatherConditions = {
    0: ["Clear Sky", "☀️"],
    1: ["Mainly Clear", "🌤️"],
    2: ["Partly Cloudy", "⛅"],
    3: ["Overcast", "☁️"],
    45: ["Foggy", "🌫️"],
    48: ["Foggy", "🌫️"],
    51: ["Light Drizzle", "🌦️"],
    53: ["Drizzle", "🌦️"],
    55: ["Heavy Drizzle", "🌧️"],
    61: ["Light Rain", "🌧️"],
    63: ["Moderate Rain", "🌧️"],
    65: ["Heavy Rain", "⛈️"],
    71: ["Light Snow", "🌨️"],
    73: ["Snow", "❄️"],
    75: ["Heavy Snow", "❄️"],
    80: ["Rain Showers", "🌦️"],
    81: ["Rain Showers", "🌧️"],
    82: ["Heavy Showers", "⛈️"],
    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm", "⛈️"],
    99: ["Heavy Thunderstorm", "⛈️"]
};

async function getWeather(city) {

    errorMessage.textContent = "";

    if (!city) {
        errorMessage.textContent = "Please enter a city name!";
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    try {

        // Get city location
        const geoURL = "https://geocoding-api.open-meteo.com/v1/search?name="
            + encodeURIComponent(city)
            + "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Location service unavailable");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        // Get weather for selected city
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable");
        }

        const weatherData = await weatherResponse.json();

        if (!weatherData.current) {
            throw new Error("Weather data not available");
        }

        const current = weatherData.current;

        const condition = weatherConditions[current.weather_code]
            || ["Unknown Condition", "🌡️"];

        // Display weather information
        cityName.textContent = location.name + ", " + location.country;

        temperature.textContent =
            Math.round(current.temperature_2m) + "°C";

        description.textContent = condition[0];

        weatherIcon.textContent = condition[1];

        humidity.textContent =
            current.relative_humidity_2m + "%";

        wind.textContent =
            current.wind_speed_10m + " km/h";

    } catch (error) {

        errorMessage.textContent = error.message;

        console.error("Weather Error:", error);

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }
}

// Search button
searchBtn.addEventListener("click", function () {
    getWeather(cityInput.value.trim());
});

// Enter key
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather(cityInput.value.trim());
    }
});

// Default weather
getWeather("Hyderabad");