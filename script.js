const API_URL = "https://api.freeapi.app/api/v1/public/meals";

const mealsContainer = document.getElementById("mealsContainer");
const loader = document.getElementById("loader");
const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.querySelector(".close-btn");

let mealsData = [];

// Fetch Meals
async function fetchMeals() {
  loader.style.display = "block";

  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    mealsData = data.data.data;

    displayMeals(mealsData);
  } catch (error) {
    mealsContainer.innerHTML = "<p>Error loading meals</p>";
  }

  loader.style.display = "none";
}

// Display Meals
function displayMeals(meals) {
  mealsContainer.innerHTML = "";

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div class="card-content">
        <h3>${meal.strMeal}</h3>
        <p>${meal.strCategory} | ${meal.strArea}</p>
      </div>
    `;

    card.addEventListener("click", () => showMealDetails(meal));

    mealsContainer.appendChild(card);
  });
}

// Show Modal
function showMealDetails(meal) {
  modal.classList.remove("hidden");

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient) {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  modalBody.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" />
    <p><strong>Category:</strong> ${meal.strCategory}</p>
    <p><strong>Area:</strong> ${meal.strArea}</p>

    <h3>Ingredients:</h3>
    <ul>
      ${ingredients.map(item => `<li>${item}</li>`).join("")}
    </ul>

    <h3>Instructions:</h3>
    <p>${meal.strInstructions}</p>

    ${
      meal.strYoutube
        ? `<a href="${meal.strYoutube}" target="_blank">▶ Watch Recipe</a>`
        : ""
    }
  `;
}

// Close Modal
closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

// Search
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = mealsData.filter(meal =>
    meal.strMeal.toLowerCase().includes(value)
  );

  displayMeals(filtered);
});

// Init
fetchMeals();