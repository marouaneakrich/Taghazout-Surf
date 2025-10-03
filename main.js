const API = "aa0910888c4e0a91cc7de6ef1138cb0a";
const city = "Taghazout";
const country = "MA";

async function getweather(){
    try {
      console.log('Fetching weather...');
      
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${API}&units=metric`;
      console.log('URL:', url);
      
      const response = await fetch(url);
      console.log('Response status:', response.status);
      
      const data = await response.json();
      console.log('Data:', data);
      
      if(response.status !== 200 || data.cod !== 200) {
        throw new Error(data.message || 'Failed to fetch weather');
      }
      
      document.getElementById('weather-data').innerHTML = `
      <h3>${data.name}</h3>
      <p>Temperature: ${data.main.temp}°C</p>
      <p>Weather: ${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind: ${data.wind.speed} m/s</p>
      `;
    } catch (error) {
      console.error('Full error:', error);
      document.getElementById('weather-data').innerHTML = `
        <p>Failed to load weather data</p>
        <p style="font-size: 0.9rem; color: #666;">Error: ${error.message}</p>
      `;
    }
}
getweather();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

