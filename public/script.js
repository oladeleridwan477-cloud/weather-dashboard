async function getWeather() {

    const city = document
        .getElementById("city")
        .value
        .toLowerCase();

    let lat;
    let lon;

    if (city === "lagos") {
        lat = 6.5244;
        lon = 3.3792;
    } else if (city === "abuja") {
        lat = 9.0765;
        lon = 7.3986;
    } else if (city === "kano") {
        lat = 12.0022;
        lon = 8.5920;
    } else {
        document.getElementById("weather").innerHTML = `
            <h2>City not supported</h2>
            <p>Try Lagos, Abuja or Kano.</p>
        `;
        return;
    }

    document.getElementById("weather").innerHTML =
        "<p>Loading weather...</p>";

    const response = await fetch(
        `/weather?lat=${lat}&lon=${lon}`
    );

    const data = await response.json();

    const icon =
        data.isDay
        ? "☀️"
        : "🌙";

    document.getElementById("weather").innerHTML = `

        <div class="weather-icon">
            ${icon}
        </div>

        <div class="temperature">
            ${data.temperature}°C
        </div>

        <div class="city">
            ${city.toUpperCase()}
        </div>

        <div class="info">
            💨 Wind Speed: ${data.windSpeed} km/h
        </div>

        <div class="info">
            ${data.isDay
                ? "Daytime"
                : "Nighttime"}
        </div>

        <div class="info">
            📅 ${new Date().toLocaleDateString()}
        </div>

    `;
}