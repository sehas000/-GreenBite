document.addEventListener('DOMContentLoaded', () => {
    // --- Breathing Animation Logic ---
    const circle = document.querySelector('.breathing-circle');
    const text = document.getElementById('breathing-text');

    function startBreathingCycle() {
        text.textContent = 'Breathe In';
        circle.classList.add('grow');
        circle.classList.remove('shrink');

        setTimeout(() => {
            text.textContent = 'Breathe Out';
            circle.classList.add('shrink');
            circle.classList.remove('grow');
        }, 4000); // Hold for 4 seconds
    }
    // Start the cycle and repeat every 8 seconds
    startBreathingCycle();
    setInterval(startBreathingCycle, 8000);


    // --- Session Progress Logic ---
    const sessionCountEl = document.getElementById('session-count');
    const resetBtn = document.getElementById('reset-sessions');
    let completedSessions = localStorage.getItem('completedSessions') || 0;
    
    // Function to update display
    function updateSessionDisplay() {
        sessionCountEl.textContent = completedSessions;
    }
    updateSessionDisplay(); // Initial display

    // NOTE: In a real app, you'd increment this after a timer completes.
    // For simplicity, we are just managing the stored value.
    resetBtn.addEventListener('click', () => {
        completedSessions = 0;
        localStorage.setItem('completedSessions', completedSessions);
        updateSessionDisplay();
    });

    // --- Ambient Sounds Logic (Requires actual audio files) ---
    // This is a placeholder as we don't have audio files.
    const soundBtns = document.querySelectorAll('.sound-btn');
    soundBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove 'active' from all buttons
            soundBtns.forEach(b => b.classList.remove('active'));
            // Add 'active' to the clicked button
            btn.classList.add('active');
            
            // In a real app, you would play the audio file here.
            console.log(`Playing ${btn.dataset.sound} sound...`);
            // Example: const audio = new Audio(`sounds/${btn.dataset.sound}.mp3`); audio.play();
        });
    });
});