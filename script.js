async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (city === "") {
    result.innerHTML = "Please enter a city name.";
    return;
  }

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results) {
      result.innerHTML = "City not found.";
      return;
    }

    const location = geoData.results[0];
    const latitude = location.latitude;
    const longitude = location.longitude;

   const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    result.innerHTML = `
      <h2>${location.name}, ${location.country}</h2>
      Temperature: ${weatherData.current.temperature_2m}°C
      Wind Speed: ${weatherData.current.wind_speed_10m} km/h
      <p>Weather Code: ${weatherData.current_weather.weathercode}</p>
    `;
  } catch (error) {
    console.error(error);
    result.innerHTML = `Error: ${error.message}`;
}
}