async function checkWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (!city) {
        result.innerHTML = "<p>Please enter a city.</p>";
        return;
    }

    result.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch(`/weather?city=${city}`);
        const data = await response.json();

        if (data.error) {
            result.innerHTML = `<p>${data.error}</p>`;
            return;
        }

        result.innerHTML = `
            <h3>${data.city}, ${data.country}</h3>
            <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png" />
            <h2>${data.temp}°C</h2>
            <p style="text-transform: capitalize">${data.description}</p>
        `;

    } catch (error) {
        result.innerHTML = "<p>Something went wrong.</p>";
    }
}
