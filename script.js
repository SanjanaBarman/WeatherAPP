const apiKey = "250c267f839c40cbb67110136252708";

async function getWeather() {
    const location = document.getElementById("locationInput").value.trim();
    if (!location) {
        alert("Please enter a location.");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Location not found");

        const data = await response.json();

        document.getElementById("locationName").textContent = `${data.location.name}, ${data.location.country}`;

        document.getElementById("temperature").textContent = data.current.temp_c;
        document.getElementById("condition").textContent = data.current.condition.text;
        document.getElementById("humidity").textContent = data.current.humidity;
        document.getElementById("wind").textContent = data.current.wind_kph;
        document.getElementById("aqi").textContent = data.current.air_quality.pm2_5.toFixed(2);

        document.getElementById("weatherResult").classList.remove("hidden");

    } catch (error) {
        alert("Error: " + error.message);
        document.getElementById("weatherResult").classList.add("hidden");
    }
}