document.addEventListener("DOMContentLoaded", () => {

    const weatherForm =
        document.querySelector("#weather-form");

    const cityInput =
        document.querySelector("#city-input");

    const searchButton =
        document.querySelector("#search-button");

    const message =
        document.querySelector("#message");

    const weatherCard =
        document.querySelector("#weather-card");

    const welcome =
        document.querySelector("#welcome");

    const cityName =
        document.querySelector("#city-name");

    const countryName =
        document.querySelector("#country-name");

    const temperature =
        document.querySelector("#temperature");

    const humidity =
        document.querySelector("#humidity");

    const windSpeed =
        document.querySelector("#wind-speed");

    const feelsLike =
        document.querySelector("#feels-like");

    const cloudCover =
        document.querySelector("#cloud-cover");

    const weatherDescription =
        document.querySelector("#weather-description");

    const weatherIcon =
        document.querySelector("#weather-icon");

    const updatedTime =
        document.querySelector("#updated-time");


    const GEOCODING_URL =
        "https://geocoding-api.open-meteo.com/v1/search";


    const WEATHER_URL =
        "https://api.open-meteo.com/v1/forecast";


    function showMessage(text, type = "") {

        message.textContent = text;

        message.className = "message";

        if (type) {
            message.classList.add(type);
        }
    }


    function getWeatherDescription(code) {

        const weatherCodes = {

            0: {
                description: "Clear sky",
                icon: "☀️"
            },

            1: {
                description: "Mainly clear",
                icon: "🌤️"
            },

            2: {
                description: "Partly cloudy",
                icon: "⛅"
            },

            3: {
                description: "Overcast",
                icon: "☁️"
            },

            45: {
                description: "Fog",
                icon: "🌫️"
            },

            48: {
                description: "Depositing rime fog",
                icon: "🌫️"
            },

            51: {
                description: "Light drizzle",
                icon: "🌦️"
            },

            53: {
                description: "Moderate drizzle",
                icon: "🌦️"
            },

            55: {
                description: "Dense drizzle",
                icon: "🌧️"
            },

            61: {
                description: "Slight rain",
                icon: "🌦️"
            },

            63: {
                description: "Moderate rain",
                icon: "🌧️"
            },

            65: {
                description: "Heavy rain",
                icon: "🌧️"
            },

            71: {
                description: "Slight snowfall",
                icon: "🌨️"
            },

            73: {
                description: "Moderate snowfall",
                icon: "❄️"
            },

            75: {
                description: "Heavy snowfall",
                icon: "❄️"
            },

            80: {
                description: "Slight rain showers",
                icon: "🌦️"
            },

            81: {
                description: "Moderate rain showers",
                icon: "🌧️"
            },

            82: {
                description: "Violent rain showers",
                icon: "⛈️"
            },

            95: {
                description: "Thunderstorm",
                icon: "⛈️"
            },

            96: {
                description: "Thunderstorm with hail",
                icon: "⛈️"
            },

            99: {
                description: "Thunderstorm with heavy hail",
                icon: "⛈️"
            }

        };


        return weatherCodes[code] || {
            description: "Unknown weather",
            icon: "🌤️"
        };
    }


    async function getCityCoordinates(city) {

        const url =
            `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;


        const response =
            await fetch(url);


        if (!response.ok) {

            throw new Error(
                "Unable to search for this city."
            );
        }


        const data =
            await response.json();


        if (
            !data.results ||
            data.results.length === 0
        ) {

            throw new Error(
                "City not found. Please check the spelling and try again."
            );
        }


        return data.results[0];
    }


    async function getWeather(latitude, longitude) {

        const url =
            `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,cloud_cover,wind_speed_10m,weather_code&timezone=auto`;


        const response =
            await fetch(url);


        if (!response.ok) {

            throw new Error(
                "Weather data could not be loaded."
            );
        }


        const data =
            await response.json();


        if (!data.current) {

            throw new Error(
                "Weather information is unavailable."
            );
        }


        return data;
    }


    function displayWeather(location, weatherData) {

        const current =
            weatherData.current;


        const weather =
            getWeatherDescription(
                current.weather_code
            );


        cityName.textContent =
            location.name;


        countryName.textContent =
            `${location.admin1 || ""}${location.admin1 ? ", " : ""}${location.country || ""}`;


        temperature.textContent =
            Math.round(
                current.temperature_2m
            );


        humidity.textContent =
            current.relative_humidity_2m;


        windSpeed.textContent =
            Math.round(
                current.wind_speed_10m
            );


        feelsLike.textContent =
            Math.round(
                current.apparent_temperature
            );


        cloudCover.textContent =
            current.cloud_cover;


        weatherDescription.textContent =
            weather.description;


        weatherIcon.textContent =
            weather.icon;


        updatedTime.textContent =
            new Date().toLocaleTimeString(
                [],
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );


        weatherCard.hidden = false;

        welcome.hidden = true;
    }


    async function searchWeather(city) {

        showMessage(
            "Searching for weather..."
        );


        searchButton.disabled = true;

        searchButton.textContent =
            "Loading...";


        try {

            const location =
                await getCityCoordinates(city);


            const weatherData =
                await getWeather(
                    location.latitude,
                    location.longitude
                );


            displayWeather(
                location,
                weatherData
            );


            showMessage(
                "Weather updated successfully.",
                "success"
            );

        } catch (error) {

            weatherCard.hidden = true;

            welcome.hidden = false;

            showMessage(
                error.message ||
                "Something went wrong. Please try again.",
                "error"
            );

        } finally {

            searchButton.disabled = false;

            searchButton.textContent =
                "Search";
        }
    }


    weatherForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const city =
                cityInput.value.trim();


            if (!city) {

                showMessage(
                    "Please enter a city name.",
                    "error"
                );

                cityInput.focus();

                return;
            }


            searchWeather(city);
        }
    );


    cityInput.focus();

});