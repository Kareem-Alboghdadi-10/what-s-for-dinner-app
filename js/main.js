var recipes = [
  {
    name: "Classic Fried Rice",
    description: "Classic stir-fried rice with protein and vegetables",
    image: "./images/Classic-Fried-Rice.avif",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "4 People",
    rating: 4.3,
    reviews: "(210 Reviews)",
    category: ["Rice", "Seafood"],
    ingredients: [
      "2 cups cooked and chilled rice (ideally day-old)",
      "150g shrimp or diced chicken",
      "1 cup mixed vegetables (peas, carrots, corn)",
      "2 beaten eggs",
      "2 tbsp soy sauce",
      "1 tsp sesame oil",
      "Vegetable oil for frying",
    ],
    instructions: [
      "Heat oil in a wok over high heat.",
      "Fry the shrimp/chicken until cooked, then remove from the pan.",
      "Add the beaten eggs and quickly scramble, breaking them into small pieces.",
      "Add the rice and vegetables to the pan and stir-fry for 3 minutes.",
      "Return protein; mix in soy sauce and sesame oil.",
      "Serve hot.",
    ],
    nutrition: {
      calories: "450 Cal",
      protein: "25 g",
      carbohydrates: "60 g",
      fat: "12 g",
      fiber: "4 g",
      sodium: "1200 mg",
    },
    tips: [
      "Use cold rice to ensure a non-sticky texture.",
      "Maintain high heat during frying for the distinct 'wok hei' flavor.",
      "A sprinkle of chopped green onions can be added for garnish and flavor.",
    ],
  },

  {
    name: "Tofu Power Bowl",
    description: "A balanced meal: Tofu, vegetable, and egg bowl.",
    image: "./images/Buddha-Bowl.avif",
    prepTime: "20 min",
    cookTime: "10 min",
    servings: "1 Person",
    rating: 4.7,
    reviews: "(450 Reviews)",
    category: ["Vegetarian", "Healthy Meal"],
    ingredients: [
      "100g cubed and fried/grilled tofu",
      "1 cup mixed lettuce and spinach leaves",
      "1/2 cup assorted vegetables (cherry tomatoes, cucumber, corn)",
      "1 boiled egg",
      "2 tbsp edamame beans",
      "Shredded red cabbage",
      "Light dressing with lemon and olive oil",
    ],
    instructions: [
      "Season and fry or grill the tofu until golden and slightly crispy.",
      "Prepare all vegetables and proteins by washing, chopping, or slicing as needed.",
      "Cook any grains or noodles if using and let them cool slightly.",
      "Arrange the lettuce and spinach at the bottom of the bowl.",
      "Arrange the remaining ingredients neatly over the greens.",
      "Add dressing as desired.",
      "Garnish with seeds, nuts, or herbs for extra flavor and texture.",
      "Serve cold as a complete meal.",
    ],
    nutrition: {
      calories: "380 Cal",
      protein: "22 g",
      carbohydrates: "40 g",
      fat: "15 g",
      fiber: "10 g",
      sodium: "450 mg",
    },
    tips: [
      "Press and dry tofu well before frying for extra crispiness.",
      "Mix colorful ingredients for better taste and nutrition.",
      "Add brown rice or quinoa for more fiber.",
      "Finish with a light dressing to enhance flavor.",
    ],
  },
  {
    name: "Garlic Butter Pan-Seared Prawns",
    description: "Garlic-butter sautéed prawns.",
    image: "./images/Pan-Seared-Prawns.avif",
    prepTime: "5 min",
    cookTime: "8 min",
    servings: "2 People",
    rating: 4.6,
    reviews: "(315 Reviews)",
    category: ["Seafood", "Quick Recipe"],
    ingredients: [
      "400g large prawns (shelled or with shell)",
      "3 tbsp butter or olive oil",
      "3 minced garlic cloves",
      "1 tsp mixed dried herbs (like oregano and parsley)",
      "Pinch of salt and black pepper",
      "Juice of half a lemon",
    ],
    instructions: [
      "Heat the butter or oil in a skillet over medium-high heat.",
      "Prepare the prawns by peeling, deveining, and patting them dry.",
      "Add the garlic and herbs, stirring for 30 seconds until fragrant.",
      "Add the prawns and season with salt and black pepper.",
      "Sear the prawns for 3-4 minutes per side until they turn pink and are fully cooked.",
      "Stir in the lemon juice and serve immediately.",
    ],
    nutrition: {
      calories: "320 Cal",
      protein: "35 g",
      carbohydrates: "5 g",
      fat: "18 g",
      fiber: "1 g",
      sodium: "600 mg",
    },
    tips: [
      "Do not overcook the prawns, as they will become tough and rubbery.",
      "Can be served over white rice or with grilled vegetables.",
      "Use compound butter with garlic and herbs for extra flavor.",
    ],
  },
  {
    name: "Veggie Chickpea Tacos",
    description: "Roasted veggie and chickpea tacos with avocado.",
    image: "./images/Vegetarian-Tacos.avif",
    prepTime: "60 min",
    cookTime: "25 min",
    servings: "4 People",
    rating: 4.4,
    reviews: "(190 Reviews)",
    category: ["Vegetarian", "Mexican"],
    ingredients: [
      "8 small taco tortillas",
      "1 cup cubed and roasted sweet potato or pumpkin",
      "1 cup cooked chickpeas",
      "1/2 sliced avocado",
      "Chopped red onion and cherry tomatoes",
      "Fresh cilantro",
      "Lime for squeezing",
    ],
    instructions: [
      "Lightly warm the tortillas in a dry skillet or oven until pliable.",
      "Prepare all vegetables by washing, peeling, and chopping as needed.",
      "Mix the roasted sweet potato/pumpkin with chickpeas and a pinch of spices.",
      "Optional: toast the tortillas slightly for extra flavor.",
      "Fill each tortilla with the vegetable and chickpea mixture.",
      "Garnish with avocado slices, red onion, tomatoes, and cilantro.",
      "Serve with lime wedges for squeezing.",
      "Add any extra toppings like yogurt, hot sauce, or seeds if desired.",
    ],
    nutrition: {
      calories: "410 Cal",
      protein: "15 g",
      carbohydrates: "65 g",
      fat: "12 g",
      fiber: "12 g",
      sodium: "300 mg",
    },
    tips: [
      "Toss vegetables with olive oil and spices, then roast until crispy.",
      "A dollop of cooling yogurt or sour cream sauce can be added for creaminess.",
      "Use corn tortillas instead of flour for a more authentic Mexican flavor.",
    ],
  },
];

// This function is called when the button is clicked in HTML
function tryAnotherRecipe() {
  // Random recipe selection
  var randomIndex = Math.floor(Math.random() * recipes.length);
  var recipe = recipes[randomIndex];
  // Updating simple text fields
  document.getElementById("recipe-image").src = recipe.image;

  document.getElementById("recipe-rating").innerHTML = recipe.rating;
  document.getElementById("recipe-reviews").innerHTML = recipe.reviews;

  document.getElementById("recipe-prep-time").innerHTML = recipe.prepTime;
  document.getElementById("recipe-cook-time").innerHTML = recipe.cookTime;
  document.getElementById("recipe-servings").innerHTML = recipe.servings;

  document.getElementById("recipe-name").innerHTML = recipe.name;
  document.getElementById("recipe-description").innerHTML = recipe.description;
  // Building Category Tags
  var tagsHTML = "";
  for (var i = 0; i < recipe.category.length; i++) {
    var category = recipe.category[i];
    var tagClass = "";

    if (i % 2 === 0) {
      tagClass =
        "text-green-700 fw-semibold fs-12 lh-16 pt-1 pb-1 ps-3 pe-3 me-3 bg-green-100 rounded-pill";
    } else {
      tagClass =
        "text-blue-700 fw-semibold fs-12 lh-16 pt-1 pb-1 ps-3 pe-3 bg-blue-100 rounded-pill";
    }

    tagsHTML += `<span class="${tagClass}">${category}</span>`;
  }

  document.getElementById("recipe-categories").innerHTML = tagsHTML;

  var timeValue = parseInt(recipe.prepTime);

  if (timeValue > 45) {
    document.getElementById("time-warning").classList.remove("d-none");
  } else {
    document.getElementById("time-warning").classList.add("d-none");
  }

  var ingredientsList = document.getElementById("ingredients-list");
  // We use innerHTML to build the ingredients list
  var ingredientsHTML = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    var ingredient = recipe.ingredients[i];

    ingredientsHTML += `
        
                        <li class="d-flex align-items-center mb-12">
                            <div class="text-white fs-12 rounded-pill d-flex align-items-center justify-content-center w-24 h-24 me-12 bg-orange-500">
                            ${i + 1}
                            </div>
                            <span class="fw-normal fs-6 lh-base text-gray-700">${ingredient}</span>
                        </li>
        `;
  }
  ingredientsList.innerHTML = ingredientsHTML;

  var instructionsContainer = document.getElementById("instructions-container");
  var instructionsHTML = "";

  for (var i = 0; i < recipe.instructions.length; i++) {
    var step = recipe.instructions[i];
    instructionsHTML += `
            <div class="d-flex align-items-center mb-4">
                <div class="w-48 h-48 me-3 text-white fs-20 lh-28 fw-bold rounded-16 bg-orange-500 d-flex align-items-center justify-content-center flex-shrink-0">
                ${i + 1}
                </div>
                    <div class="pt-2">
                        <p class="fw-normal fs-6 lh-base text-gray-700">${step}</p>
                    </div>
            </div>
        `;
  }
  instructionsContainer.innerHTML = instructionsHTML;
  // Updating nutrition values
  document.getElementById("nut-calories").innerHTML = recipe.nutrition.calories;
  document.getElementById("nut-protein").innerHTML = recipe.nutrition.protein;
  document.getElementById("nut-carbs").innerHTML =
    recipe.nutrition.carbohydrates;
  document.getElementById("nut-fat").innerHTML = recipe.nutrition.fat;
  document.getElementById("nut-fiber").innerHTML = recipe.nutrition.fiber;
  document.getElementById("nut-sodium").innerHTML = recipe.nutrition.sodium;

  //

  var tipsContainer = document.getElementById("tips-container");
  var tipsHTML = "";
  for (var i = 0; i < recipe.tips.length; i++) {
    var tip = recipe.tips[i];
    tipsHTML += `
            <div class="p-3 border-4-amber rounded-12 d-flex align-items-center bg-amber-50 mb-3">
                <span><i class="fa-solid fa-circle-check text-amber-600 fs-20 me-12 mt-1"></i></span>
                <p class="m-0 fw-normal fs-6 lh-base text-gray-700">${tip}</p>
            </div>
        `;
  }
  tipsContainer.innerHTML = tipsHTML;

  document.getElementById("ingredients-tab").click();
}
// Run on Load
window.onload = function () {
  tryAnotherRecipe();
};
