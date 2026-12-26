
// Select HTML elements

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("google-search");
const luckyButton = document.getElementById("lucky-search");


// Function to perform Google search

function performSearch() {

    const query = searchInput.value.trim();

    if (query === "") {
        alert("Please enter a search query");
        searchInput.focus();
        return;
    }

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    window.location.href = url;
}


// Google Search button

searchButton.addEventListener("click", performSearch);


// Enter key functionality

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        performSearch();
    }

});


// I'm Feeling Lucky button

luckyButton.addEventListener("click", function () {

    const query = searchInput.value.trim();

    if (query === "") {
        alert("Please enter a search query");
        searchInput.focus();
        return;
    }

    const url =
        "https://www.google.com/search?btnI=1&q=" +
        encodeURIComponent(query);

    window.location.href = url;

});
