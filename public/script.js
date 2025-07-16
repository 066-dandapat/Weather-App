async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const apiKey = "5897000e44fba5cd112c4afc69e63f39"; // Replace with your OpenWeatherMap API key

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    const resultDiv = document.getElementById('weatherResult');

    if (data.cod === 200) {
        resultDiv.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
            <p><strong>Weather:</strong> ${data.weather[0].main}</p>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
        `;
    } else {
        resultDiv.innerHTML = `<p style="color: red;">City not found. Try again.</p>`;
    }
}
