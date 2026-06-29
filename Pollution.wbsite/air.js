document.addEventListener("DOMContentLoaded", () => {
    // Show username top right
    const userDisplay = document.getElementById("user-display");
    const storedUser = localStorage.getItem("eco_user");
    if (storedUser) {
        userDisplay.innerText = JSON.parse(storedUser).name;
    } else {
        userDisplay.innerText = "Guest Guardian";
    }

    // Dummy Gamified Data setup based on prompt request
    const dashboardData = {
        aqi: 135, // You can test switching this to 40 or 160 to see colors automatically change!
        trend: [80, 95, 110, 120, 135, 140, 135]
    };

    const aqiValHTML = document.getElementById('aqi-val');
    const aqiEmoji = document.getElementById('aqi-emoji');
    const aqiText = document.getElementById('aqi-text');
    const aqiDesc = document.getElementById('aqi-desc');
    const aqiCard = document.getElementById('aqi-card');
    const aiSuggestion = document.getElementById('ai-suggestion');
    const gaugeFill = document.getElementById('gauge-fill');

    // Count Up Animation for AQI Value
    let currentCount = 0;
    const interval = setInterval(() => {
        if(currentCount >= dashboardData.aqi) {
            clearInterval(interval);
            aqiValHTML.innerText = dashboardData.aqi;
        } else {
            currentCount += Math.ceil(dashboardData.aqi / 30) || 1;
            if(currentCount > dashboardData.aqi) currentCount = dashboardData.aqi;
            aqiValHTML.innerText = currentCount;
        }
    }, 30);

    // Business Logic defining UI state!
    let strokeColor = "";
    if (dashboardData.aqi <= 50) {
        // Good Match
        aqiEmoji.innerText = "😊";
        aqiText.innerText = "Good";
        aqiText.style.color = "#4ade80"; // Bright Green
        strokeColor = "#22c55e";
        aqiCard.style.borderColor = "rgba(34, 197, 94, 0.6)";
        aqiCard.style.boxShadow = "0 0 50px rgba(34, 197, 94, 0.3)";
        aqiDesc.innerText = "The air is beautiful and clean 😊! Perfect time to go out and play.";
        aiSuggestion.innerHTML = "The air is extremely fresh!<br>Keep protecting nature! 🌿";
    } else if (dashboardData.aqi <= 150) {
        // Moderate Match
        aqiEmoji.innerText = "😐";
        aqiText.innerText = "Moderate";
        aqiText.style.color = "#fde047"; // Bright Yellow
        strokeColor = "#facc15";
        aqiCard.style.borderColor = "rgba(250, 204, 21, 0.6)";
        aqiCard.style.boxShadow = "0 0 50px rgba(250, 204, 21, 0.3)";
        aqiDesc.innerText = "The air is a little polluted 😐.\nYou can still go outside, but be careful.";
        aiSuggestion.innerHTML = "Air is getting dusty!<br>Try planting more trees 🌱 to improve air quality!";
    } else {
        // Poor Match
        aqiEmoji.innerText = "😷";
        aqiText.innerText = "Poor";
        aqiText.style.color = "#fca5a5"; // Soft Red
        strokeColor = "#ef4444";
        aqiCard.style.borderColor = "rgba(239, 68, 68, 0.6)";
        aqiCard.style.boxShadow = "0 0 50px rgba(239, 68, 68, 0.3)";
        aqiDesc.innerText = "The air is heavily polluted 😷.\nBest to play safely indoors today.";
        aiSuggestion.innerHTML = "Harmful particles detected!<br>Let's find ways to stop factories from polluting! 🏭";
    }

    // Gauge fill animation logic
    gaugeFill.style.stroke = strokeColor;
    
    // Circular length is 125.6 for r=40 on half circle arc
    setTimeout(() => {
        // limit visual gauge max to 300 AQI
        let percent = Math.min(dashboardData.aqi / 300, 1);
        let strokeOffset = 125.6 - (125.6 * percent);
        gaugeFill.style.strokeDashoffset = strokeOffset;
    }, 400);

    // Chart.js Setup for Kid-friendly graph
    const ctx = document.getElementById('aqiChart').getContext('2d');
    
    // Smooth Gradient for the chart line fill
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, strokeColor);
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    Chart.defaults.color = "#e2e8f0";

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'],
            datasets: [{
                label: 'AQI Level',
                data: dashboardData.trend,
                borderColor: strokeColor,
                backgroundColor: gradient,
                borderWidth: 5,
                tension: 0.4, // Curved line graph
                fill: true,
                pointBackgroundColor: '#1e293b',
                pointBorderColor: strokeColor,
                pointBorderWidth: 4,
                pointRadius: 6,
                pointHoverRadius: 10
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleFont: { size: 16 },
                    bodyFont: { size: 18, weight: 'bold' },
                    padding: 15,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + ' AQI';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: "#f8fafc", font: { weight: 'bold', size: 14 } },
                    grid: { color: "rgba(255,255,255,0.1)", drawBorder: false }
                },
                x: {
                    ticks: { color: "#f8fafc", font: { weight: 'bold', size: 14 } },
                    grid: { display: false, drawBorder: false }
                }
            }
        }
    });

});
