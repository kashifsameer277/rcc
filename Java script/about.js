


//  Welcome Popup (on first visit only)
window.addEventListener("load", () => {
  if (!sessionStorage.getItem("visitedAbout")) {
    alert("🌟 Welcome to Radiant Coaching Centre (RCC) – About Us Page!");
    sessionStorage.setItem("visitedAbout", "true");
  }
});

//  Back-to-Top Button

const backToTopBtn = document.createElement("button");
backToTopBtn.id = "backToTop";
backToTopBtn.title = "Go to top";
backToTopBtn.textContent = "↑";
document.body.appendChild(backToTopBtn);

// show/hide on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

// smooth scroll to top
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//  Dark/Light Mode Toggle

const modeToggle = document.createElement("button");
modeToggle.id = "modeToggle";
modeToggle.textContent = "🌙 Dark Mode";
document.body.appendChild(modeToggle);

modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  modeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// Live Date & Time in Footer

function updateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  let timeElement = document.getElementById("datetime");
  if (!timeElement) {
    timeElement = document.createElement("p");
    timeElement.id = "datetime";
    document.querySelector(".footer-bottom").appendChild(timeElement);
  }
  timeElement.textContent = now.toLocaleDateString("en-US", options);
}
setInterval(updateTime, 1000);
updateTime();

// Scroll Animation for Sections

const elements = document.querySelectorAll(
  ".history, .mission, .vision, .belief, .feature-card"
);

function showOnScroll() {
  const trigger = window.innerHeight * 0.85;
  elements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", showOnScroll);

elements.forEach((el) => {
  el.style.opacity = 0;
  el.style.transform = "translateY(50px)";
  el.style.transition = "all 0.8s ease";
});

showOnScroll(); // trigger once on load

// bg slider

const section = document.getElementById('hero-section');
const para = document.getElementById('para')

  const images = [
    './images/his bg.jpg',
    './images/his bg2.jpg',
    './images/his bg3.jpg',
    './images/his bg4.jpg',
    './images/his bg5.jpg',
    './images/his bg6.jpg'    
  ];

  const textColors = [
    '#f0e9ec',
    '#f8f2edff',
    '#e4d7cdff',
    '#543310ff',
    '#381e0bff',
    '#211d1fff'
    
    
  ];

  let current = 0;

  function changeBackground() {
    section.style.backgroundImage = `url('${images[current]}')`;
    para.style.color = textColors[current];
    current = (current + 1) % images.length;
  }

  // Initial load
  changeBackground();

  // Change every 3 seconds
  setInterval(changeBackground, 3000);
