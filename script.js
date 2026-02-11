document.addEventListener("DOMContentLoaded", function () {
  const cityInput = document.getElementById("cityInput");
  const getWeatherBtn = document.getElementById("getWeatherBtn");
  const cityOutput = document.querySelector(".cityOutput");
  const temperatureOutput = document.querySelector(".temperature");
  const descriptionOutput = document.querySelector(".description");

  API_KEY = "677a9026f41486d76dea808cb4c7a764";

  getWeatherBtn.addEventListener("click", async function () {
    const city = cityInput.value.trim();
    if (city) {
      try {
        const response = await fetchWeather(city);
        displayWeather(response);
      } catch (error) {
        alert("Error fetching weather data: " + error.message);
      }
    } else {
      alert("Please enter a city name.");
    }
  });

  async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    return await response.json();
  }

  function displayWeather(data) {
    console.log(data);
    const { name, main, weather } = data;
    cityOutput.textContent = name;
    temperatureOutput.textContent = `Temperature : ${main.temp} °C`;
    descriptionOutput.textContent = `Weather : ${weather[0].description}`;
  }
});
