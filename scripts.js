var textinput = document.querySelector("#textinput");
var btn = document.querySelector("#btn");
var main = document.querySelector(".main");
var error = document.querySelector(".error");
var recipeClose = document.querySelector(".recipeClose");
var recipDetailsContent = document.querySelector(".recipdetailscontent");


async function fetchingData(query) {
    main.innerHTML = `<h1>Fetching Recipes...</h1>`;
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await response.json();

        data.meals.forEach(function (e) {
            const { strMealThumb, strMeal, strArea, strCategory } = e;
            const box = document.createElement("div");
            box.classList.add("box");

            box.innerHTML = `
            <img src="${strMealThumb}"
                alt="">
            <h2>${strMeal}</h2>
            <h3><span>${strArea} </span>Dish</h3>
            <p>Belongs to <span> ${strCategory} </span>Category</p>
        `;

            const button = document.createElement("button");
            button.classList.add("view");
            button.textContent = "view Recipes";
            box.appendChild(button);

            button.addEventListener("click", function () {
                popbox(e)
            })
            main.appendChild(box);
        });
    } catch (error) {

        main.innerHTML = `<h1>Error in Fetching Recipes...</h1>`
    }
}

const fetchingIngrdent = (e) => {

    let ingredientsList = "";
    for (let i = 1; i <= 20; i++) {
        const ingrdient = e[`strIngredient${i}`]
        console.log(ingrdient);
        if (ingrdient) {
            const measure = e[`strMeasure${i}`]
            console.log(measure);
            ingredientsList += `<li>${measure} ${ingrdient}</li>`;

        } else {
            break;
        }
    }
    return ingredientsList;
}

const popbox = (e) => {

    console.log(e);

    recipDetailsContent.innerHTML = `
    <h2 class="recipeName">${e.strMeal}</h2>
    <h3>Ingradients: </h3>
    <ul>${fetchingIngrdent(e)}</ul>
    <div id="instruction">
        <h4>Instruction</h4>
        <h4 id="h4">${e.strInstructions}</h4>
    </div>
    `;

    recipDetailsContent.parentElement.style.display = "block";
}


recipeClose.addEventListener("click", function () {
    recipDetailsContent.parentElement.style.display = "none";

})


btn.addEventListener("click", function () {
    if (!textinput.value) {
        main.innerHTML = `<h1>Type the meal in the search box...</h1>`;
    } else {
        fetchingData(textinput.value.trim());
        textinput.value = "";
        main.innerHTML = ""
    }

})