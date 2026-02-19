let filter = document.getElementById("filterContent");

let isFilterVisible = false;

let addNew = document.getElementById("newContent");

let isAddNewVisible = false;

let noSelected = document.querySelector("h1");

function showFilter() {
    if (isAddNewVisible === true) {
        addNew.style.display = "None";
        isAddNewVisible = false;
    }
    if (isFilterVisible === false) {
        filter.style.display = "Block";
        isFilterVisible = true;

    } else {
        filter.style.display = "None";
        isFilterVisible = false;
    }
}

function showAddNew() {

    if (isFilterVisible === true) {
        filter.style.display = "None";
        isFilterVisible = false;
    }

    if (isAddNewVisible === false) {
        addNew.style.display = "Block";
        isAddNewVisible = true;

    } else {
        addNew.style.display = "None";
        isAddNewVisible = false;
    }
}

let opinionBox = document.getElementById("opinionCheckbox");
let recipeBox = document.getElementById("recipeCheckbox");
let updateBox = document.getElementById("updateCheckbox");

function filterArticles() {
    if (!opinionBox.checked && !recipeBox.checked && !updateBox.checked) {
        noSelected.innerText = "No article field selected above, please select at least one";
    }
    else {
        noSelected.innerText = "Recent Journal Articles";
    }
    if (opinionBox.checked === true && recipeBox.checked === true && updateBox.checked === true) {
        let allArticles = document.querySelectorAll("article");
        for (let i = 0; i < allArticles.length; i++) {
            allArticles[i].style.display = "block";
        }
    }
    if (opinionBox.checked === true) {
        let opinionArticles = document.querySelectorAll(".opinion");
        for (let i = 0; i < opinionArticles.length; i++) {
            opinionArticles[i].style.display = "block";
        }
    } else {
        let opinionArticles = document.querySelectorAll(".opinion");
        for (let i = 0; i < opinionArticles.length; i++) {
            opinionArticles[i].style.display = "None";
        }
    }

    if (recipeBox.checked === true) {
        let recipeArticles = document.querySelectorAll(".recipe");
        for (let i = 0; i < recipeArticles.length; i++) {
            recipeArticles[i].style.display = "block";
        }
    } else {
        let recipeArticles = document.querySelectorAll(".recipe");
        for (let i = 0; i < recipeArticles.length; i++) {
            recipeArticles[i].style.display = "None";
        }
    }

    if (updateBox.checked === true) {
        let updateArticles = document.querySelectorAll(".update");
        for (let i = 0; i < updateArticles.length; i++) {
            updateArticles[i].style.display = "block";
        }
    } else {
        let updateArticles = document.querySelectorAll(".update");
        for (let i = 0; i < updateArticles.length; i++) {
            updateArticles[i].style.display = "None";
        }
    }
}

function addNewArticle() {
    let articleTitle = document.getElementById("inputHeader").value;
    let articleText = document.getElementById("inputArticle").value;

    let selectedRadio = document.querySelector("input[name='articleType']:checked");

    if (!selectedRadio) {
        alert("Please select a type");
        return;
    }

    let typeClass = "";
    let typeText = "";

    if (selectedRadio.id === "opinionRadio") {
        typeClass = "opinion";
        typeText = "Opinion";
    } else if (selectedRadio.id === "recipeRadio") {
        typeClass = "recipe";
        typeText = "Recipe";
    } else if (selectedRadio.id === "lifeRadio") {
        typeClass = "update";
        typeText = "Update";
    }

    let newArticle = document.createElement("article");

    if (typeClass) {
        newArticle.classList.add(typeClass);
    }
    newArticle.id = "a" + (document.querySelectorAll("article").length + 1);

    newArticle.innerHTML = `
    <span class="marker">${typeText}</span>
    <h2>${articleTitle}</h2>
    <p>${articleText}</p>
    <p><a href="moreDetails.html">Read more...</a></p>
    `;

    document.getElementById("articleList").appendChild(newArticle);

    document.getElementById("inputHeader").value = "";
    document.getElementById("inputArticle").value = "";
    selectedRadio.checked = false;
}

