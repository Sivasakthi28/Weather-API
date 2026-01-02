async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");
    const apiKey = "3f87620d5ccd9d6b738a16698df8cd6a";
    if (!city) {
        result.innerHTML = "❌ Please enter a city name";
        return;
    }
    result.innerHTML = "⏳ Loading weather data...";
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},IN&units=metric&appid=${apiKey}`
        );
        if (!response.ok) {
            throw new Error("City not found");
        }
        const data = await response.json();
        result.innerHTML = `
            🌍 City: ${data.name}<br>
            🌡️ Temperature: ${data.main.temp}°C<br>
            ☁️ Weather: ${data.weather[0].description}<br>
            💨 Wind Speed: ${data.wind.speed} m/s
        `;
    } catch (error) {
        result.innerHTML = "❌ City not found. Try a nearby major city.";
    }
}
