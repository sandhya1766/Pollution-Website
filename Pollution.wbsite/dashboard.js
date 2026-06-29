// On page load, get user details and set AI message
document.addEventListener("DOMContentLoaded", () => {
    
    // Check local storage for user (saved during login)
    const userDisplay = document.getElementById("user-display");
    const storedUser = localStorage.getItem("eco_user");
    
    if(storedUser) {
        userDisplay.innerText = JSON.parse(storedUser).name;
    } else {
        userDisplay.innerText = "Guest Guardian";
    }

    // Determine dynamic AI motivation based on our game levels
    const aiMessage = document.getElementById("ai-message");
    
    // Simulate game state progression
    const gameStats = { currentLevel: 2, advice: 'Great job clearing the waters! Next objective: Air Quality. 😷 — <span style="color:var(--primary-green)">Let\'s plant trees! 🌱</span>' };

    if (gameStats.currentLevel === 2) {
        aiMessage.innerHTML = gameStats.advice;
    } else {
        aiMessage.innerHTML = 'Our planet is looking okay today! Keep exploring the Map! 🌍';
    }
});

function logout() {
    localStorage.removeItem("eco_user");
    window.location.href = "index.html";
}

// Popup Data dynamically rendered
const popupData = {
    air: {
        title: "Air Pollution",
        videoSrc: "air.mp4",
        fact: "Did you know? Trees act as natural air filters. A mature tree can absorb 48 lbs of carbon dioxide per year!",
        tips: "Walk or ride a bike instead of taking a car. Plant more trees! 🌱"
    },
    water: {
        title: "Water Pollution",
        videoSrc: "water.mp4",
        fact: "Only 1% of the Earth's water is accessible fresh water. Plastic pollution harms millions of marine animals every year.",
        tips: "Avoid single-use plastics! Turn off the tap while brushing your teeth. 🚰"
    },
    noise: {
        title: "Noise Pollution",
        videoSrc: "noise.mp4",
        fact: "Constant high noise levels can stress out not only humans, but migratory birds too!",
        tips: "Lower the volume of your devices. Respect quiet zones like parks and forests. 🕊️"
    }
};

function openPopup(type) {
    const modalContent = document.getElementById("modal-content");
    const data = popupData[type];
    
    // Dynamically inject the correct video and texts
    modalContent.innerHTML = `
        <h2>${data.title}</h2>
        <div style="height: 200px; width: 100%; border-radius: 20px; overflow: hidden; margin-bottom: 25px; position: relative; background: #e2e8f0; border: 3px solid #e2e8f0;">
            <video autoplay loop muted playsinline style="width: 100%; height: 100%; object-fit: cover; position: relative; z-index: 5;">
                <source src="${data.videoSrc}" type="video/mp4">
            </video>
            <div style="position: absolute; top:50%; left:50%; transform:translate(-50%,-50%); font-size: 3rem; z-index: 1;">
                🎬
            </div>
        </div>
        <div class="fact-box">
            <strong>Fun Fact:</strong><br>${data.fact}
        </div>
        <div class="fact-box" style="border-left-color: var(--primary-green);">
            <strong>How you can help:</strong><br>${data.tips}
        </div>
        <button class="action-btn" onclick="closePopup()">Complete Level Mission! 🚀</button>
    `;

    document.getElementById("popup-modal").classList.add("active");
}

function closePopup() {
    document.getElementById("popup-modal").classList.remove("active");
    // timeout to allow animation to fade out smoothly before destroying content
    setTimeout(() => {
        document.getElementById("modal-content").innerHTML = ''; 
    }, 300);
}
