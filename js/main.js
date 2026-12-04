const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
  menu.classList.toggle("open");

  if (menu.classList.contains("open")) {
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const textButton = document.getElementById("text-size-btn");

if (localStorage.getItem("bigText") === "yes") {
  document.body.classList.add("big-text");
  textButton.classList.add("on");
  textButton.setAttribute("aria-pressed", "true");
}

textButton.addEventListener("click", function () {
  document.body.classList.toggle("big-text");
  textButton.classList.toggle("on");

  if (document.body.classList.contains("big-text")) {
    localStorage.setItem("bigText", "yes");
    textButton.setAttribute("aria-pressed", "true");
  } else {
    localStorage.setItem("bigText", "no");
    textButton.setAttribute("aria-pressed", "false");
  }
});

const themeButton = document.getElementById("theme-btn");
const themeName = document.getElementById("theme-name");

function setTheme(theme) {
  document.body.classList.remove("dark");
  document.body.classList.remove("warm");

  if (theme === "dark") {
    document.body.classList.add("dark");
    themeName.textContent = "Dark";
  } else if (theme === "warm") {
    document.body.classList.add("warm");
    themeName.textContent = "Warm";
  } else {
    theme = "light";
    themeName.textContent = "Light";
  }

  localStorage.setItem("theme", theme);
}

setTheme(localStorage.getItem("theme"));

themeButton.addEventListener("click", function () {
  const current = localStorage.getItem("theme");

  if (current === "light") {
    setTheme("dark");
  } else if (current === "dark") {
    setTheme("warm");
  } else {
    setTheme("light");
  }
});


const readMoreButtons = document.querySelectorAll(".read-more-btn");

for (let i = 0; i < readMoreButtons.length; i++) {
  const startText = readMoreButtons[i].textContent;

  readMoreButtons[i].addEventListener("click", function () {
    const button = readMoreButtons[i];

    const moreText = document.getElementById(button.getAttribute("aria-controls"));

    moreText.classList.toggle("open");

    if (moreText.classList.contains("open")) {
      button.textContent = "Show less";
      button.setAttribute("aria-expanded", "true");
    } else {
      button.textContent = startText;
      button.setAttribute("aria-expanded", "false");
    }
  });
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let formIsOk = true;

    if (document.getElementById("contact-name").value.trim() === "") {
      showError("contact-name", "Please enter your name");
      formIsOk = false;
    } else {
      clearError("contact-name");
    }

    if (!checkEmail("contact-email")) {
      formIsOk = false;
    }

    if (document.getElementById("contact-topic").value === "") {
      showError("contact-topic", "Please choose what your message is about");
      formIsOk = false;
    } else {
      clearError("contact-topic");
    }

    if (document.getElementById("contact-message").value.trim() === "") {
      showError("contact-message", "Please write your message");
      formIsOk = false;
    } else {
      clearError("contact-message");
    }

    if (formIsOk) {
      contactForm.style.display = "none";
      const thankYou = document.getElementById("thank-you");
      thankYou.style.display = "block";
      thankYou.focus();
    } else {
      focusFirstError();
    }
  });
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  document.getElementById(fieldId + "-error").textContent = "Error: " + message;
  field.parentElement.classList.add("error");
  field.setAttribute("aria-invalid", "true");
}

function clearError(fieldId) {
  const field = document.getElementById(fieldId);
  document.getElementById(fieldId + "-error").textContent = "";
  field.parentElement.classList.remove("error");
  field.setAttribute("aria-invalid", "false");
}

function checkEmail(fieldId) {
  const email = document.getElementById(fieldId).value.trim();

  if (email === "") {
    showError(fieldId, "Please enter your email address");
    return false;
  }

  if (!email.includes("@") || !email.includes(".") || email.includes(" ")) {
    showError(fieldId, "Please enter a real email address, like name@example.com");
    return false;
  }
  clearError(fieldId);
  return true;
}

function focusFirstError() {
  const firstError = document.querySelector("[aria-invalid='true']");
  if (firstError) {
    firstError.focus();
  }
}
