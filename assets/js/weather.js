/* ═══════════════════════════════════════════════
   AgriHub — Weather Module
   ═══════════════════════════════════════════════ */

const WEATHER_API_KEY = 'ecf66ada1adb65ccd6f9da4625d577c0';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Demo fallback — shown when no real API key is configured
const DEMO_WEATHER = {
    name: 'Your Location',
    sys: { country: 'IN' },
    weather: [{ main: 'Clear', description: 'clear sky' }],
    main: { temp: 28, feels_like: 30, humidity: 62, pressure: 1013 },
    wind: { speed: 3.5 },
    visibility: 10000,
    _demo: true
};

const weatherIcons = {
    'Clear': '☀️', 'Clouds': '⛅', 'Rain': '🌧️', 'Drizzle': '🌦️',
    'Thunderstorm': '⛈️', 'Snow': '❄️', 'Mist': '🌫️', 'Fog': '🌫️',
    'Haze': '🌫️', 'Smoke': '💨', 'Dust': '🌪️', 'Tornado': '🌪️'
};

function isPlaceholderKey() {
    return !WEATHER_API_KEY || WEATHER_API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY' || WEATHER_API_KEY.trim() === '';
}

function getFarmingAdvice(condition, temp, humidity) {
    if (condition.includes('Rain') || condition.includes('Thunderstorm'))
        return '⚠️ Avoid spraying pesticides or fertilizers today. Good day for soil absorption. Ensure proper drainage in fields.';
    if (condition === 'Clear' && temp > 35)
        return '🌡️ High temperature alert. Water crops in early morning or evening. Consider mulching to retain soil moisture.';
    if (condition === 'Clear' && temp >= 20 && temp <= 32)
        return '✅ Excellent conditions for field work, spraying, and harvesting. Ideal weather for most farming activities.';
    if (humidity > 80)
        return '🍄 High humidity: Monitor crops for fungal diseases. Ensure good ventilation in stored produce.';
    if (humidity < 30)
        return '💧 Low humidity: Increase irrigation frequency. Check soil moisture levels regularly.';
    return '🌾 Weather conditions are suitable for regular farming operations.';
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('detectLocation')?.addEventListener('click', getWeather);
    document.getElementById('refreshWeather')?.addEventListener('click', getWeather);
    document.getElementById('retryWeather')?.addEventListener('click', getWeather);

    // Restore cached weather
    const cached = sessionStorage.getItem('agrihub_weather');
    if (cached) {
        try { displayWeather(JSON.parse(cached)); } catch (e) { /* ignore */ }
    }
});

function showState(state) {
    ['weatherInitial', 'weatherLoading', 'weatherDisplay', 'weatherError'].forEach(id => {
        document.getElementById(id)?.classList.add('hidden');
    });
    document.getElementById(state)?.classList.remove('hidden');
}

function getWeather() {
    // No real key → show demo data immediately
    if (isPlaceholderKey()) {
        showState('weatherLoading');
        setTimeout(() => {
            displayWeather(DEMO_WEATHER);
            if (typeof showToast === 'function')
                showToast('Demo mode — add your OpenWeatherMap API key in weather.js for live data', 'info', 5000);
        }, 1200);
        return;
    }

    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser.');
        return;
    }

    showState('weatherLoading');
    navigator.geolocation.getCurrentPosition(
        pos => fetchWeather(pos.coords.latitude, pos.coords.longitude),
        err => {
            const msgs = {
                1: 'Location access denied. Please allow location in your browser settings.',
                2: 'Location unavailable. Check your device settings.',
                3: 'Location request timed out. Please try again.'
            };
            showError(msgs[err.code] || 'Unable to get your location.');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
}

async function fetchWeather(lat, lon) {
    try {
        const res = await fetch(`${WEATHER_API_URL}?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`);
        if (res.status === 401) {
            // Invalid key → demo fallback
            displayWeather(DEMO_WEATHER);
            if (typeof showToast === 'function')
                showToast('Invalid API key. Showing demo data — update WEATHER_API_KEY in weather.js', 'warning', 5000);
            return;
        }
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        const data = await res.json();
        sessionStorage.setItem('agrihub_weather', JSON.stringify(data));
        displayWeather(data);
    } catch (e) {
        // Network error → demo fallback
        displayWeather(DEMO_WEATHER);
        if (typeof showToast === 'function')
            showToast('Network error. Showing demo weather data.', 'warning', 4000);
    }
}

function displayWeather(data) {
    showState('weatherDisplay');
    const condition = data.weather[0].main;
    const temp = Math.round(data.main.temp);
    const humidity = data.main.humidity;

    document.getElementById('weatherCity').textContent = data.name;
    document.getElementById('weatherCountry').textContent = data.sys?.country || '';
    document.getElementById('weatherIconLarge').textContent = weatherIcons[condition] || '🌡️';
    document.getElementById('weatherTemp').textContent = temp;
    document.getElementById('weatherCondition').textContent = data.weather[0].description;
    document.getElementById('weatherFeelsLike').textContent = Math.round(data.main.feels_like);
    document.getElementById('weatherHumidity').textContent = humidity + '%';
    document.getElementById('weatherWind').textContent = Math.round((data.wind?.speed || 0) * 3.6);
    document.getElementById('weatherVisibility').textContent = ((data.visibility || 10000) / 1000).toFixed(1);
    document.getElementById('weatherPressure').textContent = data.main.pressure;
    document.getElementById('adviceText').textContent = getFarmingAdvice(condition, temp, humidity);

    const timeEl = document.getElementById('weatherTime');
    if (timeEl) timeEl.textContent = data._demo
        ? '⚡ Demo mode — add your API key for live data'
        : new Date().toLocaleString();
}

function showError(msg) {
    showState('weatherError');
    const el = document.getElementById('weatherErrorMsg');
    if (el) el.textContent = msg;
}
