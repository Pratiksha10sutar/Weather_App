const apiKey = "4bcefca3b49816724286402234d94e7c"; // Replace with your OpenWeather API key
let currentTempCelsius = null;
let isCelsius = true;

async function getWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();

        currentTempCelsius = data.main.temp;

        document.getElementById("cityName").innerText = `${data.name}, ${data.sys.country}`;
        document.getElementById("weatherIcon").src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        document.getElementById("temp").innerText = `${currentTempCelsius} °C`;
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `🌬 Wind: ${data.wind.speed} m/s`;
    } catch (error) {
        alert(error.message);
    }
}

function toggleTemp() {
    if (currentTempCelsius === null) return;
    const tempElement = document.getElementById("temp");
    if (isCelsius) {
        const fahrenheit = (currentTempCelsius * 9/5 + 32).toFixed(2);
        tempElement.innerText = `${fahrenheit} °F`;
    } else {
        tempElement.innerText = `${currentTempCelsius} °C`;
    }
    isCelsius = !isCelsius;
}
