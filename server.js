const express = require("express");

const app = express();

app.use(express.static("public"));

const PORT = 3000;

app.get("/weather", async (req, res) => {
    const latitude = req.query.lat;
    const longitude = req.query.lon;

    if (!latitude || !longitude) {
        return res.status(400).json({
            error: "Latitude and longitude are required."
        });
    }

    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        const data = await response.json();

        res.json({
            temperature: data.current_weather.temperature,
            windSpeed: data.current_weather.windspeed,
            isDay: data.current_weather.is_day === 1
        });

    } catch (error) {
        res.status(500).json({
            error: "Unable to fetch weather."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});