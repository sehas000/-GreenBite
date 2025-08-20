document.addEventListener('DOMContentLoaded', () => {
    const exerciseId = parseInt(new URLSearchParams(window.location.search).get('id'));
    const content = document.getElementById('details-content');
    fetch('data/workouts.json').then(res => res.json()).then(allExercises => {
        const ex = allExercises.find(e => e.id === exerciseId);
        if (ex) {
            content.innerHTML = `
                <div class="details-grid">
                    <div class="details-image"><img src="${ex.demoImage}" alt="${ex.name}"></div>
                    <div class="details-info">
                        <h1>${ex.name}</h1>
                        <h3>Instructions</h3><ol>${ex.instructions.map(i => `<li>${i}</li>`).join('')}</ol>
                        <h3>Safety & Best Practices</h3><ul>${ex.safetyTips.map(t => `<li>${t}</li>`).join('')}</ul>
                    </div>
                </div>
                <div class="back-link"><a href="workout-generator.html" class="btn">Back to Generator</a></div>
            `;
        } else { content.innerHTML = '<p>Exercise not found.</p>'; }
    });
});