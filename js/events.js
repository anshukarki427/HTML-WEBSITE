let chosenCategory = "all";
let chosenDate = "all";

const eventCards = document.querySelectorAll(".event-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const dayButtons = document.querySelectorAll(".day-btn");
const eventMessage = document.getElementById("event-message");
const showAllButton = document.getElementById("show-all-btn");

function showEvents() {
  let count = 0;

  for (let i = 0; i < eventCards.length; i++) {
    const card = eventCards[i];
    const categoryMatches = chosenCategory === "all" || card.dataset.category === chosenCategory;
    const dateMatches = chosenDate === "all" || card.dataset.date === chosenDate;

    if (categoryMatches && dateMatches) {
      card.style.display = "flex";
      count++;
    } else {
      card.style.display = "none";
    }
  }

  let message = "Showing " + count + (count === 1 ? " event" : " events");
  if (chosenDate !== "all") {
    const day = document.querySelector(".day-btn.selected");
    message = message + " on " + day.getAttribute("aria-label").replace(", has events", "");
  }
  eventMessage.textContent = message + ".";

  if (count === 0) {
    document.getElementById("no-results").style.display = "block";
  } else {
    document.getElementById("no-results").style.display = "none";
  }

  if (chosenDate === "all") {
    showAllButton.style.display = "none";
  } else {
    showAllButton.style.display = "inline-block";
  }
}

function chooseCategory(button) {
  for (let j = 0; j < filterButtons.length; j++) {
    filterButtons[j].classList.remove("active");
    filterButtons[j].setAttribute("aria-pressed", "false");
  }
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  chosenCategory = button.dataset.category;
}

function clearDays() {
  for (let j = 0; j < dayButtons.length; j++) {
    dayButtons[j].classList.remove("selected");
    dayButtons[j].setAttribute("aria-pressed", "false");
  }
}

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    chooseCategory(filterButtons[i]);
    showEvents();
  });
}

for (let i = 0; i < dayButtons.length; i++) {
  dayButtons[i].addEventListener("click", function () {
    const wasSelected = dayButtons[i].classList.contains("selected");
    clearDays();

    if (wasSelected) {
      chosenDate = "all";
    } else {
      dayButtons[i].classList.add("selected");
      dayButtons[i].setAttribute("aria-pressed", "true");
      chosenDate = dayButtons[i].dataset.date;
      chooseCategory(filterButtons[0]);
    }
    showEvents();

    if (window.innerWidth < 1000) {
      eventMessage.scrollIntoView({ block: "start" });
    }
  });
}

showAllButton.addEventListener("click", function () {
  clearDays();
  chosenDate = "all";
  showEvents();
});

document.getElementById("next-month-btn").addEventListener("click", function () {
  document.getElementById("month-dec").style.display = "none";
  document.getElementById("month-jan").style.display = "block";
  document.getElementById("prev-month-btn").focus();
});

document.getElementById("prev-month-btn").addEventListener("click", function () {
  document.getElementById("month-jan").style.display = "none";
  document.getElementById("month-dec").style.display = "block";
  document.getElementById("next-month-btn").focus();
});
