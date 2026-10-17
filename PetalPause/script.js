/* 1. Information about each flower */
const flowers = {
    sunflower: {
        name: "Sunflower",
        meaning: "HOPE AND POSITIVITY",
        description:
            "Sunflowers remind us to keep looking for light and to believe that brighter days are possible.",
        image: "sunflower.jpg",
        alt: "A yellow sunflower in bloom"
    },
    lavender: {
        name: "Lavender",
        meaning: "CALMNESS AND PEACE",
        description:
            "Lavender represents calmness and gives us a reminder to slow down and make time for ourselves.",
        image: "lavender.jpg",
        alt: "Purple lavender flowers"
    },
    daisy: {
        name: "Daisy",
        meaning: "INNOCENCE AND NEW BEGINNINGS",
        description:
            "Daisies remind us that every day offers a chance to learn, grow, and begin again.",
        image: "daisy.jpg",
        alt: "White daisy flowers"
    },
    rose: {
        name: "Rose",
        meaning: "LOVE AND APPRECIATION",
        description:
            "Roses represent affection, gratitude, and the importance of showing care to yourself and others.",
        image: "rose.jpg",
        alt: "Pink roses in bloom"
    },
    tulip: {
        name: "Tulip",
        meaning: "WARMTH AND COMFORT",
        description:
            "Tulips represent warmth and caring connections. They remind us that we can find comfort in small moments.",
        image: "tulip.jpg",
        alt: "Colorful tulips"
    }
};

/* 2. Extra messages for the Mood Garden */
const moods = {
    hope: {
        flower: "sunflower",
        message:
            "Even when today feels difficult, there is still room for hope. Take one small step at a time."
    },
    peace: {
        flower: "lavender",
        message:
            "You do not have to solve everything today. Give yourself permission to pause and breathe."
    },
    courage: {
        flower: "tulip",
        message:
            "Being brave does not mean having no fear. Sometimes, courage is simply choosing to try."
    },
    gratitude: {
        flower: "daisy",
        message:
            "Small moments can hold great meaning. Take a moment to appreciate something good in your life."
    },
    love: {
        flower: "rose",
        message:
            "You deserve kindness and care, including from yourself. Remember that your worth is not measured by others' opinions."
    }
};

/* 3. Make the Learn More buttons work */
const learnMoreButtons = document.querySelectorAll(".learn-more");

learnMoreButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const flowerKey = button.dataset.flower;
        const flower = flowers[flowerKey];

        if (flower) {
            alert(
                flower.name + "\n\n" +
                "Meaning: " + flower.meaning + "\n\n" +
                flower.description
            );
        }
    });
});

/* 4. Find the Mood Garden elements */
const moodChoices = document.getElementById("mood-choices");
const moodResult = document.getElementById("mood-result");
const resultImage = document.getElementById("result-image");
const resultMeaning = document.getElementById("result-meaning");
const resultName = document.getElementById("result-name");
const resultDescription = document.getElementById("result-description");
const resultMessage = document.getElementById("result-message");
const chooseAgainButton = document.getElementById("choose-again");

/* 5. Display the matching flower when a mood is selected */
const moodButtons = document.querySelectorAll(".mood-option");

moodButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const moodKey = button.dataset.mood;
        const selectedMood = moods[moodKey];

        if (!selectedMood) {
            return;
        }

        const flower = flowers[selectedMood.flower];

        // Put the selected flower's information on the page
        resultImage.src = flower.image;
        resultImage.alt = flower.alt;
        resultMeaning.textContent = flower.meaning;
        resultName.textContent = flower.name;
        resultDescription.textContent = flower.description;
        resultMessage.textContent = selectedMood.message;

        // Hide the choices and show the result
        moodChoices.hidden = true;
        moodResult.hidden = false;

        // Move keyboard focus to the result heading
        resultName.setAttribute("tabindex", "-1");
        resultName.focus();
    });
});

/* 6. Let the visitor choose another feeling */
chooseAgainButton.addEventListener("click", function() {
    moodResult.hidden = true;
    moodChoices.hidden = false;

    // Return focus to the first mood option
    const firstMoodButton = document.querySelector(".mood-option");

    if (firstMoodButton) {
        firstMoodButton.focus();
    }
});

/* End of PetalPause JavaScript */