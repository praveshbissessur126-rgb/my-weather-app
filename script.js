async function getWeather() {
    const apiKey = "c336a2c9fd7759469d6123c7f904a8d3";
    const city = document.getElementById("cityInput").value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            alert("City not found!");
            return;
        }

        const temperature = Math.round(data.main.temp);
        const iconCode = data.weather[0].icon; // NEW: Grabs the icon code (e.g., "01d")

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = temperature + "°C";
        document.getElementById("desc").innerText = data.weather[0].description;

        // NEW: This tells the image tag to load the icon from the weather website
        document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        document.getElementById("weatherIcon").alt = data.weather[0].description;

        updateBackground(temperature);

    } catch (error) {
        console.log("Error fetching data", error);
    }
}
function updateBackground(temp) {
    if (temp < 0) {
        document.body.style.background = "#87CEEB"; // Icy Blue
    } else if (temp < 15) {
        document.body.style.background = "#a8dadc"; // Cool Teal
    } else if (temp < 25) {
        document.body.style.background = "#f1faee"; // Mild White/Green
    } else if (temp < 35) {
        document.body.style.background = "#e9c46a"; // Warm Yellow
    } else {
        document.body.style.background = "#e76f51"; // Hot Orange/Red
    }
}