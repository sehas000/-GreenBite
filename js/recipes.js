// HTML document එක සම්පූර්ණයෙන්ම load වුණාට පස්සේ මේ script එක වැඩ කරන්න පටන් ගන්න
document.addEventListener('DOMContentLoaded', () => {

    // HTML එකේ තියෙන අවශ්‍ය elements ටික අඳුරගන්නවා
    const recipesGrid = document.getElementById('recipes-grid');
    const searchInput = document.getElementById('search-input');
    const dietCheckboxes = document.querySelectorAll('input[name="diet"]');
    const sortSelect = document.getElementById('sort-select');
    const modal = document.getElementById('recipe-modal');
    const modalBody = document.getElementById('modal-body');
    const closeButton = document.querySelector('.close-button');

    let allRecipes = []; // JSON එකෙන් ගන්න எல்லா recipes ටික save කරගන්න තැනක්
    let favoriteIds = JSON.parse(localStorage.getItem('favoriteRecipes')) || [];

    // --- 1. JSON file එකෙන් Recipes ටික Fetch කරගන්නවා ---
    fetch('data/recipes.json')
        .then(response => response.json())
        .then(data => {
            allRecipes = data;
            renderRecipes();
        })
        .catch(error => console.error('Error fetching recipes:', error));

    // --- 2. Recipes ටික Filter, Sort කරලා පෙන්නන ප්‍රධාන Function එක ---
    function renderRecipes() {
        const searchValue = searchInput.value.toLowerCase();
        const selectedDiets = Array.from(dietCheckboxes)
                                   .filter(checkbox => checkbox.checked)
                                   .map(checkbox => checkbox.value);
        let filteredRecipes = allRecipes.filter(recipe => {
            const nameMatch = recipe.name.toLowerCase().includes(searchValue);
            const dietMatch = selectedDiets.every(diet => recipe.dietary.includes(diet));
            return nameMatch && dietMatch;
        });
        const sortValue = sortSelect.value;
        if (sortValue === 'calories-asc') {
            filteredRecipes.sort((a, b) => a.calories - b.calories);
        } else if (sortValue === 'calories-desc') {
            filteredRecipes.sort((a, b) => b.calories - b.calories);
        }
        displayRecipes(filteredRecipes);
    }

    // --- 3. Recipe Cards ටික HTML එකට එකතු කරන Function එක ---
    function displayRecipes(recipes) {
        recipesGrid.innerHTML = '';
        recipes.forEach(recipe => {
            const isFavorited = favoriteIds.includes(recipe.id);
            const card = document.createElement('div');
            card.className = 'recipe-card';
            card.dataset.id = recipe.id;
            card.innerHTML = `
                <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" data-recipe-id="${recipe.id}">
                    <i class="fas fa-heart"></i>
                </button>
                <img src="${recipe.image}" alt="${recipe.name}">
                <div class="recipe-card-content">
                    <h3>${recipe.name}</h3>
                    <p>${recipe.description}</p>
                </div>
            `;
            recipesGrid.appendChild(card);
        });
    }

    // --- 4. Filter Controls වලට Event Listeners එකතු කරනවා ---
    searchInput.addEventListener('keyup', renderRecipes);
    dietCheckboxes.forEach(checkbox => checkbox.addEventListener('change', renderRecipes));
    sortSelect.addEventListener('change', renderRecipes);

    // --- 5. Recipe Cards Click කළාම වෙන දේවල් ---
    recipesGrid.addEventListener('click', (event) => {
        const target = event.target;
        if (target.closest('.favorite-btn')) {
            const button = target.closest('.favorite-btn');
            const recipeId = parseInt(button.dataset.recipeId);
            toggleFavorite(recipeId, button);
            return;
        }
        const card = target.closest('.recipe-card');
        if (card) {
            const recipeId = parseInt(card.dataset.id);
            const recipe = allRecipes.find(r => r.id === recipeId);
            showModal(recipe);
        }
    });

    // --- 6. Favorite කරන සහ අයින් කරන Function එක ---
    function toggleFavorite(recipeId, buttonElement) {
        const index = favoriteIds.indexOf(recipeId);
        if (index > -1) {
            favoriteIds.splice(index, 1);
        } else {
            favoriteIds.push(recipeId);
        }
        localStorage.setItem('favoriteRecipes', JSON.stringify(favoriteIds));
        buttonElement.classList.toggle('favorited');
    }

    // --- 7. Modal එක පෙන්නන Function එක ---
    function showModal(recipe) {
        const stepsHtml = recipe.steps.map(step => `
            <div class="step">
                <div class="step-text">
                    <p>${step.text}</p>
                </div>
                ${step.image ? `<div class="step-image"><img src="${step.image}" alt="Cooking step"></div>` : ''}
            </div>
        `).join('');
        modalBody.innerHTML = `
            ${recipe.hero_image ? `<img src="${recipe.hero_image}" alt="${recipe.name}" class="modal-hero-image">` : ''}
            <h2>${recipe.name}</h2>
            <h3>Ingredients</h3>
            <ul>
                ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>
            <h3>Instructions</h3>
            <div class="steps-container">
                ${stepsHtml}
            </div>
        `;
        modal.classList.add('show');
    }

    // --- 8. Modal එක Close කරන Function එක ---
    function closeModal() {
        modal.classList.remove('show');
    }

    // Modal එක close කරන events
    closeButton.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            closeModal();
        }
    });
});