const API_KEY = "9c820b08d2ea8149ca153f91528822a9";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") getWeather();
});

function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    fetch(URL)
 .then(res => res.json())
 .then(data => {
        if(data.cod == 200){
            document.querySelector("h2").innerText = data.name;
            document.querySelector("h3").innerText = Math.round(data.main.temp) + "°C";
            document.querySelector(".weather-card p").innerText = data.weather[0].description;
            
            let details = document.querySelectorAll(".details p");
            details[0].innerText = `Humidity: ${data.main.humidity}%`;
            details[1].innerText = `Wind: ${data.wind.speed} km/h`;
            details[2].innerText = `Feels Like: ${Math.round(data.main.feels_like)}°C`;
        } else {
            alert("City not found: " + data.message);
        }
    })
 .catch(err => {
        alert("Error! Key active hone me 30 min lagte hain.");
   });
}