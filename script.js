// Περιμένουμε να φορτώσει όλη η σελίδα πρώτα
window.onload = function() {
    console.log("Το script φορτώθηκε!");

    // 1. Ρολόι
    function updateClock() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('el-GR');
        const clockDiv = document.getElementById('live-clock');
        
        if (clockDiv) {
            clockDiv.innerHTML = `<strong>${timeStr}</strong>`;
        }
    }

    // 2. Χαιρετισμός
    const hours = new Date().getHours();
    const greetingH1 = document.querySelector('h1');
    if (greetingH1) {
        if (hours < 12) greetingH1.innerText = "Καλημέρα, Sv6gim!";
        else if (hours < 18) greetingH1.innerText = "Καλησπέρα, Sv6gim!";
        else greetingH1.innerText = "Καλό Βράδυ, Sv6gim!";
    }

    // Στο πάνω μέρος του script.js ή μέσα στο window.onload
const apiKey = "19888af66fc5b3604537e48c449f1d88";
const city = "Ioannina"; // Βάλε την πόλη σου

function updateWeather() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=el`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === 200) {
                // Ενημέρωση Θερμοκρασίας
                document.getElementById('temperature').innerText = `${Math.round(data.main.temp)}°C`;
                
                // Ενημέρωση Περιγραφής
                document.getElementById('description').innerText = data.weather[0].description;
                
                // Ενημέρωση Εικονιδίου
                const iconCode = data.weather[0].icon;
                const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
                const iconElement = document.getElementById('weather-icon');
                iconElement.src = iconUrl;
                iconElement.style.display = "block";
                
                console.log("Weather updated for:", data.name);
            }
        })
        .catch(err => {
            console.error("Σφάλμα καιρού:", err);
            document.getElementById('description').innerText = "Αδυναμία φόρτωσης καιρού";
        });
}

// Κάλεσε τη συνάρτηση αμέσως
updateWeather();

// Ανανέωση κάθε 30 λεπτά (για να μην εξαντλήσεις το δωρεάν όριο του API)
setInterval(updateWeather, 1800000);

    setInterval(updateClock, 1000);
    updateClock();


};