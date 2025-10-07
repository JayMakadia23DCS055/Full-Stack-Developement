const weatherData = {
  Ahmedabad: "40°C",
  Mumbai: "32°C",
  Delhi: "38°C",
  Bangalore: "29°C",
  Kolkata: "35°C"
};

document.getElementById("getWeatherBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  const result = document.getElementById("weatherResult");

  if (weatherData[city]) {
    result.textContent = `The weather in ${city} is ${weatherData[city]}`;
  } else {
    result.textContent = `Sorry, weather data for "${city}" is not available.`;
  }
});
