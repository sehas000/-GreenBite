document.addEventListener('DOMContentLoaded', () => {
    const historyList = document.getElementById('history-list');
    const modal = document.getElementById('workoutDetailsModal');
    const modalTitle = document.getElementById('modal-title');
    const modalDetails = document.getElementById('modal-details');
    const closeButton = document.querySelector('.close-button');
    const clearBtn = document.getElementById('clear-history-btn');

    Promise.all([
        fetch('data/workouts.json').then(res => res.json()),
        JSON.parse(localStorage.getItem('workoutHistory')) || []
    ]).then(([allData, userHistory]) => {
        const fakeHistoryItems = allData.filter(item => item.type === 'history_item');
        const fullHistory = [...userHistory, ...fakeHistoryItems];
        displayHistory(fullHistory, allData);
    });

    function displayHistory(history, allData) {
        historyList.innerHTML = '';
        if (history.length === 0) {
            historyList.innerHTML = '<p>Your workout history is empty.</p>';
            return;
        }

        history.forEach(entry => {
            const card = document.createElement('div');
            card.className = 'history-card';
            let cardContent = '';

            if (entry.planIds) {
                const details = entry.planIds.map(id => allData.find(e => e.id === id)).filter(e => e);
                cardContent = `
                    <div class="history-card-content">
                        <h3>Workout from ${entry.date}</h3>
                        <ul>${details.map(ex => `<li>${ex.name}</li>`).join('')}</ul>
                        <button class="btn view-details-btn" data-entry-id="${entry.id}" data-entry-type="user">View Details</button>
                    </div>`;
            } else {
                cardContent = `
                    <img src="${entry.image}" alt="${entry.name}">
                    <div class="history-card-content">
                        <h3>${entry.name}</h3>
                        <p>Duration: ${entry.duration || 'N/A'}</p>
                        <ul>${entry.exercises.map(ex => `<li>${ex}</li>`).join('')}</ul>
                        <button class="btn view-details-btn" data-entry-id="${entry.id}" data-entry-type="fake">View Details</button>
                    </div>`;
            }
            card.innerHTML = cardContent;
            historyList.appendChild(card);
        });

        // Event listeners for "View Details" buttons
        const viewDetailsButtons = document.querySelectorAll('.view-details-btn');
        viewDetailsButtons.forEach(button => {
            button.addEventListener('click', function() {
                const entryId = this.getAttribute('data-entry-id');
                const entryType = this.getAttribute('data-entry-type');
                showWorkoutDetails(entryId, entryType, allData);
            });
        });
    }

    function showWorkoutDetails(id, type, allData) {
        let workout = allData.find(item => item.id == id);

        if (workout) {
            modalTitle.textContent = workout.name;
            modalDetails.innerHTML = ''; // Clear previous details

            if (type === 'fake' && workout.details) {
                workout.details.forEach(section => {
                    const sectionTitle = document.createElement('h4');
                    sectionTitle.textContent = section.title;
                    modalDetails.appendChild(sectionTitle);
                    const stepsList = document.createElement('ol');
                    section.steps.forEach(step => {
                        const listItem = document.createElement('li');
                        listItem.textContent = step;
                        stepsList.appendChild(listItem);
                    });
                    modalDetails.appendChild(stepsList);
                });
            } else if (type === 'user') {
                modalDetails.innerHTML = '<p>Details for this saved workout will be implemented later.</p>'; // Feature එක පස්සෙට දාන්න පුළුවන්
            }

            modal.style.display = "block";
        }
    }

    // Close modal when the close button or outside the modal is clicked
    closeButton.addEventListener('click', () => {
        modal.style.display = "none";
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });

    clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your entire workout history?')) {
            localStorage.removeItem('workoutHistory');
            displayHistory([], allData.filter(item => item.type === 'exercise'));
        }
    });
});