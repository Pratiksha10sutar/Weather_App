/* ---------- PUT YOUR KEYS HERE ---------- */
const apiKey ="4bcefca3b49816724286402234d94e7c";
 // <-- replace
const aqiToken ="92f1ebdb431c2d1844d52c37b8eb1cc0b4207055";// <-- replace
/* ---------------------------------------- */


let currentTempCelsius = null;
let isCelsius = true;

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const weatherResponse = await fetch(weatherURL);
    if (!weatherResponse.ok) throw new Error("City not found");
    const data = await weatherResponse.json();

    currentTempCelsius = data.main.temp;

    document.getElementById("cityName").innerText = `${data.name}, ${data.sys.country}`;
    document.getElementById("weatherIcon").src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    document.getElementById("temp").innerText = `${currentTempCelsius} °C`;
    document.getElementById("description").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText = `🌬 Wind: ${data.wind.speed} m/s`;

    // AQI API
    const aqiURL = `https://api.waqi.info/feed/${city}/?token=${aqiToken}`;
    const aqiResponse = await fetch(aqiURL);
    const aqiData = await aqiResponse.json();
    if (aqiData.status === "ok") {
      const aqi = aqiData.data.aqi;
      document.getElementById("aqiValue").innerText = `AQI: ${aqi}`;
      document.getElementById("aqiStatus").innerText = getAQIStatus(aqi);
    } else {
      document.getElementById("aqiValue").innerText = "AQI: N/A";
      document.getElementById("aqiStatus").innerText = "";
    }

    document.getElementById("weatherCard").classList.remove("hidden");
  } catch (error) {
    alert(error.message);
  }
}

function toggleTemp() {
  if (currentTempCelsius === null) return;

  let tempElement = document.getElementById("temp");
  if (isCelsius) {
    let fahrenheit = (currentTempCelsius * 9/5 + 32).toFixed(2);
    tempElement.innerText = `${fahrenheit} °F`;
  } else {
    tempElement.innerText = `${currentTempCelsius} °C`;
  }
  isCelsius = !isCelsius;
}

function getAQIStatus(aqi) {
  if (aqi <= 50) return "Good 😊";
  if (aqi <= 100) return "Moderate 😐";
  if (aqi <= 150) return "Unhealthy for Sensitive Groups 😷";
  if (aqi <= 200) return "Unhealthy 🤒";
  if (aqi <= 300) return "Very Unhealthy 😡";
  return "Hazardous ☠️";
}