document.addEventListener('DOMContentLoaded', () => {

    const favoritesGrid = document.getElementById('favorites-grid');
    let allRecipes = [];

    // --- 1. Get Favorite IDs and Fetch All Recipes ---
    // First, get the list of saved recipe IDs from localStorage
    let favoriteIds = JSON.parse(localStorage.getItem('favoriteRecipes')) || [];

    // Then, fetch the main recipe data file to get full details
    fetch('data/recipes.json')
        .then(response => response.json())
        .then(data => {
            allRecipes = data;
            // Now that we have all recipes, filter them to get only the favorites
            const favoriteRecipes = allRecipes.filter(recipe => favoriteIds.includes(recipe.id));
            displayFavoriteRecipes(favoriteRecipes);
        })
        .catch(error => console.error('Error fetching recipes:', error));

    // --- 2. Function to Display Favorite Recipes ---
    function displayFavoriteRecipes(recipes) {
        favoritesGrid.innerHTML = ''; // Clear the grid

        if (recipes.length === 0) {
            favoritesGrid.innerHTML = '<p>You haven\'t saved any favorite recipes yet. Click the heart icon on a recipe to add it here!</p>';
            return;
        }

        recipes.forEach(recipe => {
            const card = document.createElement('div');
            card.className = 'recipe-card';
            // We don't add the favorite button here, just the recipe info
            card.innerHTML = `
                <img src="${recipe.image}" alt="${recipe.name}">
                <div class="recipe-card-content">
                    <h3>${recipe.name}</h3>
                    <p>${recipe.description}</p>
                </div>
            `;
            favoritesGrid.appendChild(card);
        });
    }
});