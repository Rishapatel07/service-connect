// LOGIN FUNCTION
function loginDemo(event) {
    event.preventDefault();
    window.location.href = "/home";
}


// REGISTER FUNCTION
function showRegister(event) {
    event.preventDefault();
    alert("Registration feature coming soon!");
}


// SEARCH FUNCTION
function searchServices() {

    const input = document.getElementById("serviceSearch");

    if (!input) return;

    const searchText = input.value.toLowerCase().trim();

    filterServices(searchText);
}


// FILTER FUNCTION
function filterServices(searchText) {

    const cards = document.querySelectorAll(".service-card");

    const message = document.getElementById("noResults");

    let found = 0;

    cards.forEach(function(card) {

        const serviceName = card.querySelector("h3")
            .textContent.toLowerCase();

        const category = card.dataset.category.toLowerCase();

        const matches =
            serviceName.includes(searchText) ||
            category.includes(searchText);

        card.style.display = matches ? "" : "none";

        if (matches) {
            found++;
        }

    });

    if (message) {
        message.style.display = found === 0 ? "block" : "none";
    }

    const servicesSection = document.getElementById("services");

    if (servicesSection) {
        servicesSection.scrollIntoView({
            behavior: "smooth"
        });
    }

}


// SEARCH WHEN ENTER IS PRESSED
document.addEventListener("DOMContentLoaded", function() {

    const searchInput = document.getElementById("serviceSearch");

    if (searchInput) {

        searchInput.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {
                event.preventDefault();
                searchServices();
            }

        });

    }

});