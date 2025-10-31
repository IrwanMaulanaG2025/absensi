function toggleMenu() {
  document.getElementById("menumobile").classList.toggle("show");
}

const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
})

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})

window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

  const apiKey = "4d0a432201c60145aa131d199f64697a"; // ganti dengan API key
  const city = "purwokerto"; // ganti sesuai kota sekolah

  function getWeatherIcon(condition) {
    switch(condition.toLowerCase()) {
      case 'clear': return '🌞'; // cerah
      case 'clouds': return '🌥️'; // mendung
      case 'rain': return '🌧️'; // hujan
      case 'drizzle': return '🌦️'; // gerimis
      case 'thunderstorm': return '⛈️'; // petir
      case 'snow': return '❄️'; // salju
      case 'mist':
      case 'fog': return '🌫️'; // kabut
      default: return '🌡️'; // default
    }
  }

  async function getWeather() {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
      const data = await response.json();

      const temp = data.main.temp;
      const condition = data.weather[0].main;
      const description = data.weather[0].description;

      const icon = getWeatherIcon(condition);

      document.getElementById("weather-icon").innerText = icon;
      document.getElementById("weather-info").innerText = `${description}, ${temp}°C`;
    } catch (error) {
      document.getElementById("weather-info").innerText = "Gagal mengambil data cuaca.";
      console.error(error);
    }
  }

  getWeather();
  setInterval(getWeather, 600000);

  function updateClock() {
    const now = new Date();
    let hours = now.getHours().toString().padStart(2, "0");
    let minutes = now.getMinutes().toString().padStart(2, "0");
    let seconds = now.getSeconds().toString().padStart(2, "0");

    document.getElementById("time").textContent = `${hours}:${minutes}:${seconds}`;

    
  }

  setInterval(updateClock, 1000);
    updateClock();