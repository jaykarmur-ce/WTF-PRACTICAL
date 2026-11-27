// Tokri - practical 4 (DOM + events)

// ---- adding one extra product with JS (createElement + appendChild) ----
// done first so the new card also gets the cart / hover / search code below
const productContainer = document.getElementById("productContainer");

const newProduct = document.createElement("div");
newProduct.className = "product-card";
newProduct.innerHTML = `
    <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" alt="Backpack">
    <h3>Canvas Backpack</h3>
    <p class="price">₹1,499</p>
    <button class="addCart">Add to Bag</button>
`;
productContainer.appendChild(newProduct);


// ---- selecting elements ----
const storeTitle = document.getElementById("storeTitle");          // by id
const themeBtn = document.getElementById("themeBtn");
const cartCount = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

const productCards = document.getElementsByClassName("product-card"); // by class
const navigationItems = document.getElementsByTagName("li");          // by tag
const welcomeText = document.querySelector(".hero h2");               // first match
const addCartButtons = document.querySelectorAll(".addCart");         // all matches


// ---- dark mode (click) ----
let darkMode = false;

themeBtn.addEventListener("click", function () {
    darkMode = !darkMode;
    document.body.classList.toggle("dark");

    if (darkMode) {
        themeBtn.textContent = "Light Mode";
        welcomeText.textContent = "Good evening from Tokri";
    } else {
        themeBtn.textContent = "Dark Mode";
        welcomeText.textContent = "Hello from Tokri";
    }
});


// ---- add to bag (click) ----
let cart = 0;

addCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        cart++;
        cartCount.textContent = cart;

        button.textContent = "Added!";
        button.style.backgroundColor = "#c2541b";

        setTimeout(function () {
            button.textContent = "Add to Bag";
            button.style.backgroundColor = "";
        }, 1000);
    });
});


// ---- hover effect on cards (mouseover / mouseout) ----
for (let i = 0; i < productCards.length; i++) {
    productCards[i].addEventListener("mouseover", function () {
        this.classList.add("highlight");
        this.style.boxShadow = "6px 8px 0 #e2a63b";
    });

    productCards[i].addEventListener("mouseout", function () {
        this.classList.remove("highlight");
        this.style.boxShadow = "";   // back to the css value
    });
}


// ---- double click on the logo ----
storeTitle.addEventListener("dblclick", function () {
    storeTitle.textContent = "Tokri - Everyday Finds";
    storeTitle.style.color = "#e2a63b";

    setTimeout(function () {
        storeTitle.textContent = "Tokri";
        storeTitle.style.color = "";
    }, 2000);
});


// ---- search: Enter key (keydown) ----
searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchMessage.textContent = "Searching for: " + searchInput.value;
    }
});

// ---- search: filter while typing (keyup) ----
searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") return;   // keep the keydown message

    const searchValue = searchInput.value.toLowerCase().trim();
    let found = 0;

    for (let i = 0; i < productCards.length; i++) {
        const productName = productCards[i].querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            productCards[i].style.display = "block";
            found++;
        } else {
            productCards[i].style.display = "none";
        }
    }

    if (searchValue === "") {
        searchMessage.textContent = "";
    } else if (found === 0) {
        searchMessage.textContent = "Nothing found for \"" + searchValue + "\"";
    } else {
        searchMessage.textContent = found + " item(s) found";
    }
});


// ---- dropdown (change) ----
const category = document.getElementById("category");
const formMessage = document.getElementById("formMessage");

category.addEventListener("change", function () {
    if (this.value !== "") {
        formMessage.textContent = "You picked: " + this.options[this.selectedIndex].text;
        formMessage.style.color = "#1f4b3f";
    } else {
        formMessage.textContent = "";
    }
});


// ---- feedback form (submit) ----
const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const selectedCategory = category.value;

    if (name === "" || email === "" || selectedCategory === "") {
        formMessage.textContent = "Please fill in all the fields.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent = "Thanks " + name + ", we got your feedback!";
    formMessage.style.color = "green";
    feedbackForm.reset();
});


// ---- image popup ----
const productImages = document.querySelectorAll(".product-card img");
const imagePreview = document.getElementById("imagePreview");
const previewImage = document.getElementById("previewImage");
const closePreview = document.getElementById("closePreview");

productImages.forEach(function (image) {
    image.addEventListener("click", function () {
        previewImage.src = this.src;
        imagePreview.style.display = "flex";
    });
});

closePreview.addEventListener("click", function () {
    imagePreview.style.display = "none";
});


// ---- show / hide menu ----
const menuBtn = document.getElementById("menuBtn");
const menuItems = document.getElementById("menuItems");

menuBtn.addEventListener("click", function () {
    if (menuItems.style.display === "block") {
        menuItems.style.display = "none";
        menuBtn.textContent = "☰ Show Menu";
    } else {
        menuItems.style.display = "block";
        menuBtn.textContent = "✕ Hide Menu";
    }
});


// ---- replacing content (replaceChildren) ----
const description = document.getElementById("description");
const newText = document.createElement("span");
newText.textContent = "Handpicked stuff, delivered to your door.";
description.replaceChildren(newText);


// ---- removing an element (remove) ----
const temporaryMessage = document.createElement("p");
temporaryMessage.id = "temporaryMessage";
temporaryMessage.textContent = "Free delivery on orders above ₹999 (today only)";
document.querySelector(".hero").appendChild(temporaryMessage);

setTimeout(function () {
    temporaryMessage.remove();
}, 5000);


// ---- nav + menu items (click) ----
for (let i = 0; i < navigationItems.length; i++) {
    navigationItems[i].addEventListener("click", function () {
        alert("You clicked: " + this.textContent);
    });
}


// ---- changing attributes and styles ----
storeTitle.setAttribute("title", "Double click me");
welcomeText.style.letterSpacing = "0.5px";
