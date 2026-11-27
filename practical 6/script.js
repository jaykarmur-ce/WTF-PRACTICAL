// ============================================
// 1. setTimeout()
// ============================================

setTimeout(function () {

    document.getElementById("offer").innerHTML =
        "This week: 20% off on Bali and Dubai trips.";

}, 3000);


// ============================================
// 2. setInterval()
// ============================================

const offers = [
    "This week: 20% off on Bali and Dubai trips.",
    "Airport pickup is free on every international trip.",
    "Book 45 days ahead and we'll upgrade your room.",
    "Travelling as a group of 4+? Ask us about group rates."
];

let offerIndex = 0;

setInterval(function () {

    offerIndex++;

    if (offerIndex >= offers.length) {
        offerIndex = 0;
    }

    document.getElementById("offer").innerHTML =
        offers[offerIndex];

}, 5000);


// ============================================
// 3. CALLBACK FUNCTION
// ============================================

function authenticateUser(callback) {

    console.log("Authenticating user...");

    setTimeout(function () {

        console.log("User authentication completed.");

        callback();

    }, 1500);
}


function loadUserPreferences() {

    console.log("Loading user preferences...");

    const destination =
        localStorage.getItem("destination");

    if (destination) {

        document.getElementById("destination").value =
            destination;

        document.getElementById("savedMessage").innerHTML =
            "Last time you picked " + destination + ".";
    }

    console.log("Preferences loaded.");
}


// Execute asynchronous operations in sequence

function startJourney() {

    document.getElementById("welcome").innerHTML =
        "One sec, getting things ready...";

    authenticateUser(function () {

        loadUserPreferences();

        document.getElementById("welcome").innerHTML =
            "All set. Scroll down and pick a trip.";

    });
}


// ============================================
// 4. FETCH API
// ============================================

async function loadPackages() {

    const loading =
        document.getElementById("loading");

    const container =
        document.getElementById("packageContainer");

    const error =
        document.getElementById("error");

    try {

        loading.style.display = "block";
        error.innerHTML = "";

        const response =
            await fetch("packages.json");

        if (!response.ok) {
            throw new Error(
                "Unable to retrieve package information."
            );
        }

        const packages =
            await response.json();

        displayPackages(packages);

    }
    catch (err) {

        error.innerHTML =
            "Couldn't load trips. " + err.message;

    }
    finally {

        loading.style.display = "none";

    }
}


// ============================================
// 5. DISPLAY JSON DATA
// ============================================

function displayPackages(packages) {

    const container =
        document.getElementById("packageContainer");

    container.innerHTML = "";

    packages.forEach(function (pkg) {

        const card =
            document.createElement("div");

        card.className = "package";

        card.innerHTML = `
            <div class="photo">
                <img src="${pkg.image}" alt="${pkg.destination}" loading="lazy"
                     onerror="this.parentElement.classList.add('no-img'); this.remove();">
                <span class="duration">${pkg.duration}</span>
            </div>

            <div class="package-body">
                <h3>${pkg.destination}</h3>

                <p class="desc">
                    ${pkg.description}
                </p>

                <div class="package-foot">
                    <p class="price">
                        ₹${pkg.price.toLocaleString("en-IN")}
                        <small>per person</small>
                    </p>

                    <button onclick="selectDestination('${pkg.destination}')">
                        Pick this
                    </button>
                </div>
            </div>
        `;

        container.appendChild(card);

    });
}


// ============================================
// 6. LOCAL STORAGE
// ============================================

function savePreference() {

    const destination =
        document.getElementById("destination").value;

    if (destination === "") {

        alert("Please select a destination.");

        return;
    }

    localStorage.setItem(
        "destination",
        destination
    );

    document.getElementById("savedMessage").innerHTML =
        "Saved. We'll remember " + destination + " for next time.";
}


// Select destination from package card

function selectDestination(destination) {

    document.getElementById("destination").value =
        destination;

    localStorage.setItem(
        "destination",
        destination
    );

    document.getElementById("savedMessage").innerHTML =
        "Good choice. " + destination +
        " is saved as your pick.";

}


// ============================================
// 7. SESSION STORAGE
// ============================================

function initializeSession() {

    let visitCount =
        sessionStorage.getItem("visitCount");

    if (visitCount === null) {

        visitCount = 1;

    } else {

        visitCount =
            parseInt(visitCount) + 1;
    }

    sessionStorage.setItem(
        "visitCount",
        visitCount
    );

    document.getElementById("sessionInfo").innerHTML =
        "Visits this session: " +
        visitCount;
}


// ============================================
// 8. THEME USING LOCAL STORAGE
// ============================================

const themeButton =
    document.getElementById("themeBtn");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
        themeButton.innerHTML = "Light mode";

    } else {

        localStorage.setItem("theme", "light");
        themeButton.innerHTML = "Dark mode";

    }

});


// Retrieve saved theme

function loadTheme() {

    const theme =
        localStorage.getItem("theme");

    if (theme === "dark") {

        document.body.classList.add("dark");
        themeButton.innerHTML = "Light mode";

    }

}


// ============================================
// 9. PAGE INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    loadPackages();

    loadTheme();

    loadUserPreferences();

    initializeSession();

});