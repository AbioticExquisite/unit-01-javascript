"use strict";
const EXAM_DATE = new Date(2026, 10, 25);


function checkScreen() {
    if (window.innerWidth < 600) {
        document.getElementById("screenMsg").textContent = "Small screen: turn your device sideways for a bigger card.";
    }
    else {
        document.getElementById("screenMsg").textContent = "Window width: " + (window.innerWidth) + "px"
    }
}


function startApp() {
    checkScreen();
    // checkpoint 3
    document.getElementById("nextBtn").addEventListener("click", nextCard);
    document.getElementById("card").addEventListener("mouseover", highlightCard);
    document.getElementById("card").addEventListener("mouseout", unhighlightCard);
    document.addEventListener("keydown", checkKey);

    showCard(current);

    // checkpoint 4
    showCountdown();
    updateScore();
    document.getElementById("shuffleBtn").addEventListener("click", shuffleCard);
    document.getElementById("gotBtn").addEventListener("click", markGot);
    document.getElementById("missBtn").addEventListener("click", markMissed);
    document.getElementById("resetBtn").addEventListener("click", resetScore);

    // checkpoint 5
    renderList();
    document.getElementById("searchBox").addEventListener("keyup", searchDeck);

    // checkpoint 6
    document.getElementById("questionInput").addEventListener("focus", showHint);
    document.getElementById("objectiveSelect").addEventListener("change", showDomain);
}

function getDomain(objective) {
    switch (objective.charAt(0)) {
        case "1":
            return "Operators, Methods, and Keywords";
        case "2":
            return "Variables, Data Types, and Functions";
        case "3":
            return "Decisions and Loops";
        case "4":
            return "Document Object Model";
        case "5":
            return "5 HTML Forms";
        default:
            return "Unknown domain";
    };
}

function Card(question, answer, objective) {
    this.question = question;
    this.answer = answer;
    this.objective = objective;
    this.getLabel = function () {
        return "Obj " + this.objective + " | " + getDomain(objective);
    };
}

let deck = [
    new Card('"5" + 3', "53 -- a string plus a number with join the two together", "1.1"),
    new Card("a++", "postfix -- adding one to a after it's used", "1.1"),
    new Card("typeof null", "object -- null always returns as an object", "2.1"),
    new Card("typeof NaN", "number -- NaN is used for numbers", "2.1"),
    new Card('"5" == 5', "true -- double equal looks past the string and sees the values (5)", "3.1"),
    new Card('"5" === 5', "false -- triple equal is more strict so it differentiates the string and number", "3.1"),
    new Card("NaN === NaN", "true -- NaN is equal to itself", "3.1"),
    new Card('parseInt("3.9")', "3 -- parseInt only takes the integer", "2.1"),
    new Card("toFixed type", "string -- toFixed always returns a string", "2.1"),
    new Card("Math.round(-2.5)", "-2 -- rounding a negative moves it up or to the left of the number line", "2.4"),
];

// Checkpoint 3
let current = 0

function showCard(index) {
    document.getElementById("cardLabel").textContent = deck[index].getLabel();
    document.getElementById("cardQuestion").textContent = deck[index].question
    document.getElementById("cardAnswer").textContent = deck[index].answer
    document.getElementById("cardAnswer").style.display = "none"
    document.getElementById("cardNumber").textContent = "Card " + (index + 1) + " of " + deck.length;
}

function flipCard() {
    if (document.getElementById("cardAnswer").style.display === "none") {
        document.getElementById("cardAnswer").style.display = "block";
    } else {
        document.getElementById("cardAnswer").style.display = "none";
    }
}

function nextCard() {
    current++
    if (current % deck.length === 0) {
        current = 0;
    }
    showCard(current);
}

function highlightCard() {
    let card = document.getElementById("card");
    card.className = "card highlight";
}

function unhighlightCard() {
    let card = document.getElementById("card")
    card.className = "card"
}

function checkKey(event) {
    if (event.key === "ArrowRight") {
        nextCard();
    }
}

// checkpoint 4
let gotIt = 0;
let missed = 0;

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleCard() {
    current = getRandom(0, deck.length - 1);
    showCard(current);
}
function updateScore() {
    if (document.getElementById("scoreMsg").textContent === "") {
        document.getElementById("scoreMsg").textContent = "No cards scored yet."
    } else {
        document.getElementById("scoreMsg").textContent = gotIt + " of " + (gotIt + missed) + " correct (" + Math.round((gotIt / (gotIt + missed)) * 100) + " %) "
    }
    if (Math.round((gotIt / (gotIt + missed)) * 100).toFixed(1) >= 90) {
        document.getElementById("scoreMsg").textContent += "Exam ready!"
    } else if (Math.round((gotIt / (gotIt + missed)) * 100).toFixed(1) >= 80) {
        document.getElementById("scoreMsg").textContent += "Almost there. Keep flipping."
    } else if (Math.round((gotIt / (gotIt + missed)) * 100).toFixed(1) >= 70) {
        document.getElementById("scoreMsg").textContent += "Flip your missed cards again."
    }
}

function markGot() {
    gotIt += 1
    current++
    updateScore()
}

function markMissed() {
    missed += 1
    current++
    updateScore()
}

function resetScore() {
    let reset = confirm("Reset your score to 0?")
    if (reset === true) {
        gotIt = 0
        missed = 0
        document.getElementById("scoreMsg").textContent = ""
        updateScore()
    }
}

function showCountdown() {
    let date = new Date()
    document.getElementById("countdown").textContent = Math.ceil((EXAM_DATE - date) / (1000 * 60 * 60 * 24)) + " day until exam day." +
        EXAM_DATE.toLocaleDateString("en-US")
    if (date >= EXAM_DATE) {
        document.getElementById("countdown").textContent = "Exam day is here " + EXAM_DATE.toLocaleString("en-US") + ", You've got this! "
    }
}

// checkpoint 5
function renderList() {
    document.getElementById("cardList").innerHTML = "";
    for (let i = 0; i < deck.length; i++) {
        let li = document.createElement("li");
        li.textContent = deck[i].question + " [" + deck[i].answer + "]";
        document.getElementById("cardList").appendChild(li);
    }
    document.getElementById("cardCount").textContent = deck.length;
}

function searchDeck() {
    let search = document.getElementById("searchBox").value.toLowerCase();
    let lists = document.getElementsByTagName("li");
// couldn't write it simpler
    for (let i = 0; i < lists.length; i++) {
        if (search.trim() === "") {
            lists[i].classList = "";
            document.getElementById("searchMsg").textContent = "";
        }
        else if (lists[i].textContent.toLowerCase().includes(search.trim())) {
            lists[i].classList = "match";
        } else {
            lists[i].classList = "";
            document.getElementById("searchMsg").textContent = "";
        }
    }
    document.getElementById("searchMsg").textContent = document.getElementsByClassName("match").length + " matches found for " + '"' + search + '"';
}

// checkpoint 6
function showHint() {
    document.getElementById("hintMsg").textContent = "Tip: copy the code exactly, quotes and all.";
}
function hideHint() {
    document.getElementById("hintMsg").textContent = "";
}

function showDomain() {
    const objective = document.getElementById("objectiveSelect").value;
    if (objective === "") {
        document.getElementById("domainMsg").textContent = "";
    } else {
        document.getElementById("domainMsg").textContent = "Domain: " + getDomain(objective);
    }
}

function addCard() {
    const question = document.forms["addForm"].elements["question"].value.trim();
    const answer = document.getElementById("answerInput").value.trim();
    const objective = document.getElementById("objectiveSelect").value;
    try {
        if (question === "") {
            throw new Error("Type a question first.");
        }
        if (answer === "") {
            throw new Error("Type an answer first.");
        }
        if (objective === "") {
            throw new Error("Pick an exam objective.");
        }
        for (let i = 0; i < deck.length; i++) {
            if (deck[i].question.toLowerCase() === question.toLowerCase()) {
                throw new Error("That card is already in your deck.");
                break;
            }
        }
        deck.push(new Card(question, answer, objective));
        document.getElementById("formError").textContent = "";
        document.forms["addForm"].elements["question"].value = "";
        document.getElementById("answerInput").value = "";
        renderList();
    } catch (err) {
        document.getElementById("formError").textContent = err.message;
    } finally {
        document.getElementById("cardCount").textContent = deck.length;
    }
    return false;
}
