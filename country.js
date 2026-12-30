

const countries = {

    "north-america": [
        "Belize",
        "Canada",
        "Costa Rica",
        "El Salvador",
        "Guatemala",
        "Honduras",
        "Mexico",
        "Nicaragua",
        "Panama",
        "United States",
        "Antigua and Barbuda",
        "Bahamas",
        "Barbados",
        "Cuba",
        "Dominica",
        "Dominican Republic",
        "Grenada",
        "Haiti",
        "Jamaica",
        "Saint Kitts and Nevis",
        "Saint Lucia",
        "Saint Vincent and the Grenadines",
        "Trinidad and Tobago"
    ],

    "south-america": [
        "Argentina",
        "Bolivia",
        "Brazil",
        "Chile",
        "Colombia",
        "Ecuador",
        "Guyana",
        "Paraguay",
        "Peru",
        "Suriname",
        "Uruguay",
        "Venezuela"
    ]

};


// Read selected region from URL

const urlParams = new URLSearchParams(window.location.search);

const selectedRegion = urlParams.get("region");


// Get HTML elements

const countryContainer =
    document.getElementById("countryContainer");

const regionTitle =
    document.getElementById("regionTitle");

const regionDescription =
    document.getElementById("regionDescription");


// Display countries

function displayCountries() {

    if (!countries[selectedRegion]) {

        regionTitle.textContent = "Explore All Countries";

        countryContainer.innerHTML =
            "<p>Please select a region from the homepage.</p>";

        return;
    }

    const countryList = countries[selectedRegion];

    regionTitle.textContent =
        selectedRegion === "north-america"
            ? "North America & Caribbean"
            : "South America";

    regionDescription.textContent =
        "Select a country to explore scholarship opportunities.";

    countryList.forEach(function(country) {

        const countryCard = document.createElement("div");

        countryCard.classList.add("country-card");

        countryCard.innerHTML = `
            <h3>${country}</h3>
            <p>Explore Scholarships →</p>
        `;

        countryCard.addEventListener("click", function() {

           window.location.href =
    "scholarship.html?country=" +
    encodeURIComponent(country);
        });

        countryContainer.appendChild(countryCard);

    });

}


// Call the function

displayCountries();
