document.addEventListener('DOMContentLoaded', () => {
    const historyList = document.getElementById('history-list');

    Promise.all([
        fetch('data/workouts.json').then(res => res.json()),
        JSON.parse(localStorage.getItem('workoutHistory')) || []
    ]).then(([allData, userHistory]) => {
        
        // --- "බොරුවට" පෙන්නන History Items ටික ---
        const fakeHistoryItems = allData.filter(item => item.type === 'history_item');
        
        // User save කරපු history එකයි, fake history එකයි දෙකම එකතු කරනවා
        const fullHistory = [...userHistory, ...fakeHistoryItems];
        
        displayHistory(fullHistory, allData);
    });

    function displayHistory(history, allData) {
        historyList.innerHTML = '';
        if (history.length === 0) {
            historyList.innerHTML = '<p>Your workout history is empty.</p>'; return;
        }

        history.forEach(entry => {
            const card = document.createElement('div');
            card.className = 'history-card';
            
            // මේ entry එක user save කරපු එකක්ද, fake එකක්ද කියලා බලනවා
            if (entry.planIds) { // User save කරපු එකක් නම්...
                const details = entry.planIds.map(id => allData.find(e => e.id === id)).filter(e => e);
                card.innerHTML = `
                    <div class="history-card-content">
                        <h3>Workout from ${entry.date}</h3>
                        <ul>${details.map(ex => `<li>${ex.name}</li>`).join('')}</ul>
                        <a href="#" class="btn">Repeat Workout</a>
                    </div>`;
            } else { // Fake entry එකක් නම්...
                 card.innerHTML = `
                    <img src="${entry.image}" alt="${entry.name}">
                    <div class="history-card-content">
                        <h3>${entry.name}</h3>
                        <p>Duration: ${entry.duration}</p>
                        <ul>${entry.exercises.map(ex => `<li>${ex}</li>`).join('')}</ul>
                        <a href="#" class="btn">View Details</a>
                    </div>`;
            }
            historyList.appendChild(card);
        });
    }
});