const params = new URLSearchParams(window.location.search);
const eventFromLink = params.get("event");

if (eventFromLink) {
  document.getElementById("event-choice").value = eventFromLink;
}

function goToStep(stepNumber) {
  for (let i = 1; i <= 3; i++) {
    document.getElementById("step-" + i).classList.remove("show");

    const circle = document.getElementById("progress-" + i);
    circle.classList.remove("active");
    circle.classList.remove("done");
    circle.removeAttribute("aria-current");

    if (i < stepNumber) {
      circle.classList.add("done");
    }
  }

  document.getElementById("step-" + stepNumber).classList.add("show");
  document.getElementById("progress-" + stepNumber).classList.add("active");
  document.getElementById("progress-" + stepNumber).setAttribute("aria-current", "step");

  document.querySelector("#step-" + stepNumber + " h2").focus();
}

function checkStep1() {
  if (document.getElementById("event-choice").value === "") {
    showError("event-choice", "Please choose an event");
    focusFirstError();
    return false;
  }
  clearError("event-choice");
  return true;
}

function checkStep2() {
  let ok = true;

  if (document.getElementById("first-name").value.trim() === "") {
    showError("first-name", "Please enter your first name");
    ok = false;
  } else {
    clearError("first-name");
  }

  if (document.getElementById("last-name").value.trim() === "") {
    showError("last-name", "Please enter your last name");
    ok = false;
  } else {
    clearError("last-name");
  }

  if (!checkEmail("email")) {
    ok = false;
  }

  const phone = document.getElementById("phone").value.replaceAll(" ", "");
  if (phone !== "" && (isNaN(phone) || phone.length < 10 || phone.length > 13)) {
    showError("phone", "Please enter a phone number like 07700 900123");
    ok = false;
  } else {
    clearError("phone");
  }

  if (!ok) {
    focusFirstError();
  }
  return ok;
}

function fillCheckTable() {
  const eventList = document.getElementById("event-choice");

  const eventName = eventList.options[eventList.selectedIndex].text;

  const ticked = document.querySelectorAll("input[name='needs']:checked");
  let needs = "None";
  if (ticked.length > 0) {
    needs = "";
    for (let i = 0; i < ticked.length; i++) {
      if (i > 0) {
        needs = needs + ", ";
      }
      needs = needs + ticked[i].value;
    }
  }

  let phone = document.getElementById("phone").value.trim();
  if (phone === "") {
    phone = "Not given";
  }

  document.getElementById("check-event").textContent = eventName;
  document.getElementById("check-people").textContent = document.getElementById("people").value;
  document.getElementById("check-name").textContent =
    document.getElementById("first-name").value.trim() + " " + document.getElementById("last-name").value.trim();
  document.getElementById("check-email").textContent = document.getElementById("email").value.trim();
  document.getElementById("check-phone").textContent = phone;
  document.getElementById("check-needs").textContent = needs;
  document.getElementById("check-contact").textContent =
    document.querySelector("input[name='contact']:checked").value;
}

document.getElementById("step1-next").addEventListener("click", function () {
  if (checkStep1()) {
    goToStep(2);
  }
});

document.getElementById("step2-back").addEventListener("click", function () {
  goToStep(1);
});

document.getElementById("step2-next").addEventListener("click", function () {
  if (checkStep2()) {
    fillCheckTable();
    goToStep(3);
  }
});

document.getElementById("step3-back").addEventListener("click", function () {
  goToStep(2);
});

document.getElementById("change-event").addEventListener("click", function () {
  goToStep(1);
});

document.getElementById("change-details").addEventListener("click", function () {
  goToStep(2);
});

document.getElementById("booking-form").addEventListener("submit", function (event) {
  event.preventDefault();

  if (!document.getElementById("agree").checked) {
    showError("agree", "Please tick the box to agree before you confirm");
    focusFirstError();
    return;
  }
  clearError("agree");

  const reference = "CMH-" + Math.floor(1000 + Math.random() * 9000);

  const eventList = document.getElementById("event-choice");
  document.getElementById("confirm-name").textContent = document.getElementById("first-name").value.trim();
  document.getElementById("confirm-event").textContent = eventList.options[eventList.selectedIndex].text;
  document.getElementById("confirm-email").textContent = document.getElementById("email").value.trim();
  document.getElementById("confirm-reference").textContent = reference;

  document.getElementById("booking-form").style.display = "none";
  document.getElementById("progress").style.display = "none";
  document.getElementById("confirmation").style.display = "block";
  document.getElementById("confirm-heading").focus();
});
