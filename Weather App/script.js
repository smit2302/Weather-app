const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector("#search-btn");

async function checkWeather(city) {
    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("City not found!");
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&wind_speed_unit=kmh`;
        const response = await fetch(weatherUrl);
        const data = await response.json();

        console.log("Weather Data:", data);

        document.querySelector(".city").innerHTML = name;
        document.querySelector(".temp").innerHTML = Math.round(data.current.temperature_2m) + "°C";
        document.querySelector(".humidity").innerHTML = "Humidity: " + data.current.relative_humidity_2m + "%";
        document.querySelector(".wind").innerHTML = "Wind: " + data.current.wind_speed_10m + " km/h";

        const code = data.current.weather_code;
        if (code >= 1 && code <= 3) { // Partly Cloudy
            document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1534088568595-a066f7104211?q=80&w=1000&auto=format&fit=crop')";
        } else if (code === 0) { // Clear Sky
            document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop')";
        } else { // Rain or Storm
            document.body.style.backgroundImage = "url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1000&auto=format&fit=crop')";
        }

    } catch (error) {
        console.error("Error:", error);
    }
}

searchBtn.addEventListener("click", () => checkWeather(searchBox.value));
searchBox.addEventListener("keypress", (e) => { if(e.key === "Enter") checkWeather(searchBox.value); });