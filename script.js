function getWeather() {
    const city = document.getElementById('cityInput').value

    if (city == "") {
        alert('please enter the city name!')
        return;
    }

    const apiKey = 'ad7c894b1206bad3350fb1f2c29414a6'
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`)
            }
            return response.json()
        }).then(data => {
            if (data.cod == '404') {
                document.getElementById('weatherResult').innerHTML = "❌ City not found!"
                return;
            }

            if (!data.sys || !data.main || !data.weather) {
                document.getElementById('weatherResult').innerHTML = "⚠️ Invalid data received from API";
                return
            }

            const weatherHTML = `
             <h2>${data.name}, ${data.sys.country}</h2>
              <p>🌡️ Temperature: ${data.main.temp}°C</p>
              <p>☁️ Weather: ${data.weather[0].description}</p>
               <p>💧 Humidity: ${data.main.humidity}%</p>
               <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
            `
            document.getElementById('weatherResult').innerHTML = weatherHTML
        })
        .catch(error => {
            console.log("Error:", error)
            document.getElementById('weatherResult').innerHTML =  "⚠️ Error: " + error.message + "<br>Check console for details";
        })

}