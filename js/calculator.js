// HTML document එක සම්පූර්ණයෙන්ම load වුණාට පස්සේ මේ script එක වැඩ කරන්න පටන් ගන්න
document.addEventListener('DOMContentLoaded', () => {

    // HTML එකේ තියෙන Form එක සහ Results section එක අඳුරගන්නවා
    const form = document.getElementById('calorie-form');
    const resultsSection = document.getElementById('results-section');

    // Form එක Submit කළාම (Calculate button එක click කළාම) මේ function එක වැඩ කරනවා
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Form එක submit වෙලා page එක refresh වෙන එක නවත්වනවා

        // --- 1. User ඇතුළත් කරපු දත්ත ටික අරගන්නවා ---
        const age = parseInt(document.getElementById('age').value);
        const gender = document.getElementById('gender').value;
        const height = parseInt(document.getElementById('height').value);
        const weight = parseInt(document.getElementById('weight').value);
        const activityFactor = parseFloat(document.getElementById('activity').value);

        // --- 2. BMR (Basal Metabolic Rate) එක ගණනය කරනවා ---
        let bmr = 0;
        // Assignment එකේ දීලා තියෙන formula එක පාවිච්චි කරනවා
        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else { // female
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        // --- 3. TDEE (Total Daily Energy Expenditure) එක ගණනය කරනවා ---
        const tdee = bmr * activityFactor;

        // --- 4. Macronutrients (කාබෝ, ප්‍රෝටීන්, මේද) ගණනය කරනවා ---
        const carbs = (tdee * 0.50) / 4;  // දවසට අවශ්‍ය කැලරි වලින් 50%
        const protein = (tdee * 0.20) / 4; // දවසට අවශ්‍ය කැලරි වලින් 20%
        const fat = (tdee * 0.30) / 9;   // දවසට අවශ්‍ය කැලරි වලින් 30%

        // --- 5. ගණනය කරපු ප්‍රතිඵල ටික පිටුවේ පෙන්නනවා ---
        displayResults(bmr, tdee, carbs, protein, fat);
    });

    // ප්‍රතිඵල ටික අදාළ තැන් වලට දාලා, results section එක පෙන්වන function එක
    function displayResults(bmr, tdee, carbs, protein, fat) {
        // ප්‍රතිඵල ටික අදාළ HTML elements වලට දානවා
        document.getElementById('bmr-result').textContent = Math.round(bmr);
        document.getElementById('tdee-result').textContent = Math.round(tdee);
        document.getElementById('carbs-result').textContent = `${Math.round(carbs)}g`;
        document.getElementById('protein-result').textContent = `${Math.round(protein)}g`;
        document.getElementById('fat-result').textContent = `${Math.round(fat)}g`;

        // හංගලා තිබුණු results section එක පෙන්වනවා
        resultsSection.classList.remove('hidden');

        // Results section එකට userව scroll කරනවා
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
});