const accordionButtons = document.querySelectorAll(".accordion-btn");

function setTopic(button, open) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  const sign = button.querySelector(".sign");

  if (open) {
    panel.classList.add("open");
    button.setAttribute("aria-expanded", "true");
    sign.textContent = "−";
  } else {
    panel.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
    sign.textContent = "+";
  }
}

for (let i = 0; i < accordionButtons.length; i++) {
  accordionButtons[i].addEventListener("click", function () {
    const isOpen = accordionButtons[i].getAttribute("aria-expanded") === "true";
    setTopic(accordionButtons[i], !isOpen);
  });
}

document.getElementById("open-all-btn").addEventListener("click", function () {
  for (let i = 0; i < accordionButtons.length; i++) {
    setTopic(accordionButtons[i], true);
  }
});

document.getElementById("close-all-btn").addEventListener("click", function () {
  for (let i = 0; i < accordionButtons.length; i++) {
    setTopic(accordionButtons[i], false);
  }
});

function openService(id) {
  const target = document.getElementById(id);
  if (!target) {
    return;
  }
  const topic = target.closest(".accordion-item");
  if (!topic) {
    return;
  }
  setTopic(topic.querySelector(".accordion-btn"), true);

  if (target.classList.contains("service")) {
    const old = document.querySelector(".service.highlight");
    if (old) {
      old.classList.remove("highlight");
    }
    target.classList.add("highlight");
    target.scrollIntoView();
    target.focus();
  }
}

if (window.location.hash !== "") {
  openService(window.location.hash.substring(1));
}

const glanceLinks = document.querySelectorAll(".glance-link");

for (let i = 0; i < glanceLinks.length; i++) {
  glanceLinks[i].addEventListener("click", function (event) {
    event.preventDefault();
    const id = glanceLinks[i].getAttribute("href").substring(1);
    history.replaceState(null, "", "#" + id);
    openService(id);
  });
}

const searchInput = document.getElementById("search-input");
const searchMessage = document.getElementById("search-message");
const topics = document.querySelectorAll(".accordion-item");

searchInput.addEventListener("input", function () {
  const searchWord = searchInput.value.trim().toLowerCase();
  let found = 0;

  for (let i = 0; i < topics.length; i++) {
    const services = topics[i].querySelectorAll(".service");
    let foundInTopic = 0;

    for (let j = 0; j < services.length; j++) {
      const text = services[j].textContent.toLowerCase();

      if (text.includes(searchWord)) {
        services[j].style.display = "block";
        foundInTopic++;
      } else {
        services[j].style.display = "none";
      }
    }

    if (foundInTopic === 0) {
      topics[i].style.display = "none";
    } else {
      topics[i].style.display = "block";
    }

    if (searchWord !== "") {
      setTopic(topics[i].querySelector(".accordion-btn"), foundInTopic > 0);
    }

    found = found + foundInTopic;
  }

  if (searchWord === "") {
    searchMessage.textContent = "";
  } else if (found === 0) {
    searchMessage.textContent = "Sorry, nothing matches \"" + searchInput.value + "\". Try another word, or call us on 020 7946 0482.";
  } else if (found === 1) {
    searchMessage.textContent = "1 service found.";
  } else {
    searchMessage.textContent = found + " services found.";
  }
});
