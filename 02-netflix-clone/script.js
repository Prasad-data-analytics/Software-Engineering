
// =========================
// 1. MOVIE DATA
// =========================

const movies = [
    {
        title: "Stranger Things",
        genre: "Sci-Fi",
        image: "assets/images/stranger-things.jpg"
    },
    {
        title: "Wednesday",
        genre: "Mystery",
        image: "assets/images/wednesday.jpg"
    },
    {
        title: "Dark",
        genre: "Thriller",
        image: "assets/images/dark.jpg"
    },
    {
        title: "Money Heist",
        genre: "Crime",
        image: "assets/images/money-heist.jpg"
    },
    {
        title: "Squid Game",
        genre: "Thriller",
        image: "assets/images/squid-game.jpg"
    },
    {
        title: "The Crown",
        genre: "Drama",
        image: "assets/images/the-crown.jpg"
    }
];


// =========================
// 2. FEATURE DATA
// =========================

const features = [
    {
        title: "Enjoy on your TV",
        description: "Watch on smart TVs, gaming consoles and other devices.",
        icon: "📺"
    },
    {
        title: "Download your shows",
        description: "Save your favourites and enjoy them offline.",
        icon: "⬇️"
    },
    {
        title: "Watch everywhere",
        description: "Enjoy entertainment on your phone, tablet or laptop.",
        icon: "📱"
    },
    {
        title: "Create profiles for kids",
        description: "Discover entertainment for the whole family.",
        icon: "👨‍👩‍👧"
    }
];


// =========================
// 3. FAQ DATA
// =========================

const faqs = [
    {
        question: "What is Netflix?",
        answer: "Netflix is a streaming service offering movies, television shows, documentaries and other entertainment."
    },
    {
        question: "How much does Netflix cost?",
        answer: "Subscription prices depend on your country and selected plan. Visit the official Netflix website for current pricing."
    },
    {
        question: "Where can I watch?",
        answer: "Netflix supports compatible smart TVs, smartphones, tablets and computers."
    },
    {
        question: "How do I cancel?",
        answer: "Manage or cancel your subscription through your official Netflix account."
    },
    {
        question: "What can I watch on Netflix?",
        answer: "Netflix offers movies, original series, documentaries and entertainment across many genres."
    },
    {
        question: "Is Netflix good for kids?",
        answer: "Netflix provides dedicated children's profiles and parental controls."
    }
];


// =========================
// 4. RENDER MOVIE CARDS
// =========================

const movieGrid = document.getElementById("movie-grid");

function renderMovies() {

    movieGrid.innerHTML = movies.map((movie, index) => {

        return `
            <article class="movie-card">

                <span class="movie-rank">
                    ${index + 1}
                </span>

                <img
                    src="${movie.image}"
                    alt="${movie.title} poster"
                    loading="lazy"
                >

                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <p>${movie.genre}</p>
                </div>

            </article>
        `;

    }).join("");

}


// =========================
// 5. RENDER FEATURE CARDS
// =========================

const featureGrid = document.getElementById("feature-grid");

function renderFeatures() {

    featureGrid.innerHTML = features.map(feature => {

        return `
            <article class="feature-card">

                <h3>${feature.title}</h3>

                <p>${feature.description}</p>

                <span class="feature-icon" aria-hidden="true">
                    ${feature.icon}
                </span>

            </article>
        `;

    }).join("");

}


// =========================
// 6. RENDER FAQ ITEMS
// =========================

const faqContainer = document.getElementById("faq-container");

function renderFAQs() {

    faqContainer.innerHTML = faqs.map((faq, index) => {

        return `
            <div class="faq-item">

                <button
                    class="faq-question"
                    aria-expanded="false"
                    aria-controls="faq-answer-${index}"
                >

                    <span>${faq.question}</span>

                    <span class="faq-icon" aria-hidden="true">
                        +
                    </span>

                </button>

                <div
                    class="faq-answer"
                    id="faq-answer-${index}"
                    hidden
                >
                    ${faq.answer}
                </div>

            </div>
        `;

    }).join("");

}


// =========================
// 7. FAQ INTERACTION
// =========================

function initializeFAQs() {

    const questions = document.querySelectorAll(".faq-question");

    questions.forEach(question => {

        question.addEventListener("click", function () {

            const item = question.closest(".faq-item");

            const answer = item.querySelector(".faq-answer");

            const isOpen = item.classList.contains("active");

            // Close all FAQ items

            document.querySelectorAll(".faq-item").forEach(faq => {

                faq.classList.remove("active");

                faq.querySelector(".faq-answer").hidden = true;

                faq.querySelector(".faq-question")
                    .setAttribute("aria-expanded", "false");

            });

            // Open selected FAQ if previously closed

            if (!isOpen) {

                item.classList.add("active");

                answer.hidden = false;

                question.setAttribute("aria-expanded", "true");

            }

        });

    });

}


// =========================
// 8. EMAIL FORM HANDLING
// =========================

const emailForm = document.getElementById("email-form");
const emailInput = document.getElementById("email-input");
const formMessage = document.getElementById("form-message");

emailForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email || !emailInput.checkValidity()) {

        formMessage.textContent = "Please enter a valid email address.";

        formMessage.className = "error";

        return;
    }

    formMessage.textContent =
        "Demo successful! No account has been created and no email has been stored.";

    formMessage.className = "success";

    emailForm.reset();

});


// =========================
// 9. LANGUAGE SELECTION
// =========================

const translations = {
    en: {
        title: "Unlimited movies, TV shows and more",
        subtitle: "Watch anywhere. Cancel anytime.",
        description: "Ready to watch? Enter your email to get started."
    },
    hi: {
        title: "अनलिमिटेड फ़िल्में, टीवी शो और बहुत कुछ",
        subtitle: "कहीं भी देखें। कभी भी कैंसल करें।",
        description: "शुरू करने के लिए अपना ईमेल दर्ज करें।"
    }
};

const language = document.getElementById("language");

language.addEventListener("change", function() {

    const selectedLanguage = language.value;

    const content = translations[selectedLanguage];

    document.getElementById("hero-title").textContent =
        content.title;

    document.getElementById("hero-subtitle").textContent =
        content.subtitle;

    document.getElementById("hero-description").textContent =
        content.description;

    document.getElementById("hero-title").lang = selectedLanguage;
    document.getElementById("hero-subtitle").lang = selectedLanguage;
    document.getElementById("hero-description").lang = selectedLanguage;

});


// =========================
// 10. SIGN IN DEMONSTRATION
// =========================

document.getElementById("sign-in")
    .addEventListener("click", function() {

        alert("This is an educational demo. Authentication is not implemented.");

    });


// =========================
// 11. INITIALIZE APPLICATION
// =========================

function initializeApp() {

    renderMovies();

    renderFeatures();

    renderFAQs();

    initializeFAQs();

    console.log("Netflix Clone initialized successfully.");

}

initializeApp();
