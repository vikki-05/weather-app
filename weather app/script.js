const apiKey = '49e6a55a9bd71b65c67d9b491977ab9f'; // Your OpenWeatherMap API key

document.getElementById('search-btn').addEventListener('click', () => {
    const city = document.getElementById('city-input').value.trim();
    const weatherResult = document.getElementById('weather-result');

    if (city === '') {
        alert('Please enter a city name');
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    const weatherResult = document.getElementById('weather-result');
    weatherResult.innerHTML = 'Loading...';

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (response.status === 401) {
            weatherResult.innerHTML = `<p>❌ Invalid API key. Please check your API key.</p>`;
            return;
        }

        const data = await response.json();

        if (data.cod === 200) {
            weatherResult.innerHTML = `
                <h2>${data.name}, ${data.sys.country}</h2>
                <p>🌡 Temperature: ${data.main.temp}°C</p>
                <p>☁ Weather: ${data.weather[0].description}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
            `;
        } else {
            weatherResult.innerHTML = `<p>❌ ${data.message}</p>`;
        }

    } catch (error) {
        weatherResult.innerHTML = `<p>❌ Error fetching data. Please try again.</p>`;
        console.error(error);
    }
}
