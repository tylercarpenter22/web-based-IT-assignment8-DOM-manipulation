//Tyler Carpenter

//When the user clicks the "Filter Articles" button, a menu appears with the checkboxes to filter. 
function showFilter(){
    const filterForm = document.getElementById("filterContent");
    const newContentForm = document.getElementById("newContent");

    if(filterForm.style.display === "block"){
        filterForm.style.display = "none";
    } else {
        filterForm.style.display = "block";
        newContentForm.style.display = "none";
    }
}

//When the user clicks the "Add New Article" button, a form appears.
function showAddNew(){
    const newContentForm = document.getElementById("newContent");
    const filterForm = document.getElementById("filterContent");

    if(newContentForm.style.display === "flex"){
        newContentForm.style.display = "none";
    } else {
        newContentForm.style.display = "flex";
        filterForm.style.display = "none";
    }
}

//When the user enters a new article and presses "Add New Article", the content appears in the list with the correct styles.
function addNewArticle(){
    const title = document.getElementById("inputHeader").value;
    const text = document.getElementById("inputArticle").value;
    const type = document.querySelector("input[name='articleType']:checked");

    if (title === "" || text === "" || type === null) {
        alert("Please fill out all fields before submitting.");
        return;
    }
    let articleClass, markerText;
    if (type.id === "opinionRadio") {
        articleClass = "opinion";
        markerText = "Opinion";
    } else if (type.id === "recipeRadio") {
        articleClass = "recipe";
        markerText = "Recipe";
    } else {
        articleClass = "update";
        markerText = "Life Update";
    }

    const newArticle = document.createElement("article");
    newArticle.classList.add(articleClass);
    newArticle.innerHTML = `
        <span class="marker">${markerText}</span>
        <h2>${title}</h2>
        <p>${text}</p>
    `;
    document.getElementById("articleList").appendChild(newArticle);
}

//When the user checks/unchecks a box for filtering, each of the articles of that type are hidden/shown accordingly.
function filterArticles(){
    const opinions = document.querySelectorAll("article.opinion");
    const recipes = document.querySelectorAll("article.recipe");
    const updates = document.querySelectorAll("article.update");
    const showOpinions = document.getElementById("opinionCheckbox").checked;
    const showRecipes = document.getElementById("recipeCheckbox").checked;
    const showUpdates = document.getElementById("updateCheckbox").checked;

    opinions.forEach(article => {
        article.style.display = showOpinions ? "block" : "none";
    });
    recipes.forEach(article => {
        article.style.display = showRecipes ? "block" : "none";
    });
    updates.forEach(article => {
        article.style.display = showUpdates ? "block" : "none";
    });
}