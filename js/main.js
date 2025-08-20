// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Auto-rotating Hero Slogans ---
    const slogans = [
        "Nourish Your Body, Elevate Your Life.",
        "Healthy Habits, Happy Life.",
        "Wellness is a Journey, Not a Destination.",
        "Eat Well, Live Well, Be Well."
    ];

    const sloganElement = document.getElementById('hero-slogan');

    if (sloganElement) {
        let currentSloganIndex = 0;
        // This function runs every 5 seconds (5000 milliseconds)
        setInterval(() => {
            currentSloganIndex = (currentSloganIndex + 1) % slogans.length;
            sloganElement.textContent = slogans[currentSloganIndex];
        }, 5000);
    }

    // --- 2. Health Tip of the Day Logic ---
    const healthTips = [
        "Drink at least 8 glasses of water today.",
        "Take a 15-minute walk during your lunch break.",
        "Eat a piece of fruit with your breakfast.",
        "Stretch your body for 5 minutes after waking up.",
        "Get at least 30 minutes of moderate exercise.",
        "Avoid sugary drinks and opt for water instead.",
        "Eat a balanced meal with protein, carbs, and healthy fats.",
        "Practice mindful eating: chew slowly and savor your food.",
        "Get 7-9 hours of quality sleep tonight.",
        "Take a few deep breaths when you feel stressed."
        // You can add more tips here
    ];

    const tipElement = document.getElementById('daily-tip');
    if (tipElement) {
        // Get today's date (e.g., 18th of the month)
        const today = new Date().getDate();
        // Use the date to pick a tip. The '%' operator makes sure we cycle through the tips.
        tipElement.textContent = `"${healthTips[(today - 1) % healthTips.length]}"`;
    }

});