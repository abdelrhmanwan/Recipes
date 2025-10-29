let searchInput = document.getElementById("search-input");
let searchBtn = document.getElementById("search-btn");
let recipeList = document.getElementById("recipe-list");
let recipeDetails = document.querySelector(".recipe-details");

searchBtn.onclick = function getRecipes() {
  let searchTerm = searchInput.value.trim();
  let apiurl = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

  fetch(apiurl)
    .then(res => res.ok && res.json())
    .then(data => displayRecipes(data))
    .catch(err => console.log(err));
};
// ? عرض النتائج
function displayRecipes(recipes) {
  recipeList.innerHTML = "";
  if (recipes.meals == null) {
    recipeList.innerHTML = "<p class='text-center fw-bold fs-5 text-danger'>No Recipes Found</p>";
    return;
  }

  recipes.meals.forEach(recipe => {
    recipeList.innerHTML += `
      <div class="col">
        <div class="card border-0 shadow-sm">
          <img src="${recipe.strMealThumb}" class="card-img-top" alt="">
          <div class="card-body text-center">
            <h5 class="card-title">${recipe.strMeal}</h5>
            <a href="#" class="recipe-btn btn btn-primary rounded-pill px-4" data-id="${recipe.idMeal}">Get Recipe</a>
          </div>
        </div>
      </div>
    `;
  });
}
// جلب تفاصيل الوصفة
recipeList.onclick=function getRecipeDetails(e) {
  if (e.target.classList.contains("recipe-btn")) {
    e.preventDefault();
    let id = e.target.getAttribute("data-id");
    let apiurl = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
    fetch(apiurl)
      .then(res => res.ok && res.json())
      .then(data => displayRecipeDetails(data));
  }
};
// ? عرض التفاصيل في الشريط الجانبي
function displayRecipeDetails(recipeItem) {
  let item = recipeItem.meals[0];
  recipeDetails.classList.add("active"); 
  recipeDetails.innerHTML = `
    <div class="d-flex justify-content-between align-items-start mb-3">
      <h4 class="mt-2 text-danger">${item.strMeal}</h4>
      <button type="button" class="btn-close" aria-label="Close"></button>
    </div>
    <p class="fw-bold mb-1 text-danger">Instructions:</p>
    <p class="card-text text-light">${item.strInstructions}</p>
    <a href="${item.strYoutube}" target="_blank" class="btn btn-danger mt-1 w-100">Watch Video</a>
  `;
   recipeDetails.scrollIntoView({ behavior: "smooth", block: "start" });
}
//إغلاق التفاصيل عند الضغط على X
recipeDetails.onclick = function (e) {
  if (e.target.classList.contains("btn-close")) {
    recipeDetails.classList.remove("active"); 
    recipeDetails.innerHTML = ""; 
  }
};


