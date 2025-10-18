// --- 1️⃣ Scroll-to-Top Button ---
const scrollBtn = document.createElement("button");
scrollBtn.innerText = "↑ Top";
scrollBtn.id = "scrollTopBtn";
document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "10px 15px";
scrollBtn.style.backgroundColor = "#7A003C";
scrollBtn.style.color = "white";
scrollBtn.style.border = "none";
scrollBtn.style.borderRadius = "5px";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "1000";

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// --- 2️⃣ Faculty Search ---
const heading = document.querySelector(".heading");
const controlsContainer = document.createElement("div");
controlsContainer.classList.add("controls-container");
heading.after(controlsContainer);

const searchInput = document.createElement("input");
searchInput.type = "text";
searchInput.placeholder = "🔍 Search faculty by name...";
searchInput.style.padding = "10px";
searchInput.style.width = "50%";
searchInput.style.border = "1px solid #ccc";
searchInput.style.borderRadius = "5px";
searchInput.style.marginRight = "10px";

controlsContainer.appendChild(searchInput);

// --- 3️⃣ Sort Dropdown ---
const sortSelect = document.createElement("select");
sortSelect.innerHTML = `
  <option value="">Sort by Subject</option>
  <option value="asc">A → Z</option>
  <option value="desc">Z → A</option>
`;
sortSelect.style.padding = "10px";
sortSelect.style.border = "1px solid #ccc";
sortSelect.style.borderRadius = "5px";
controlsContainer.appendChild(sortSelect);

// Function to sort faculty profiles
function sortFaculty(order) {
  const container = document.querySelector(".faculty-list");
  const profiles = Array.from(container.querySelectorAll(".faculty-profile"));
  
  profiles.sort((a, b) => {
    const subjectA = a.querySelector("p strong + text, p:nth-of-type(2)")?.innerText || "";
    const subjectB = b.querySelector("p strong + text, p:nth-of-type(2)")?.innerText || "";
    return order === "asc"
      ? subjectA.localeCompare(subjectB)
      : subjectB.localeCompare(subjectA);
  });

  profiles.forEach(profile => container.appendChild(profile));
}

sortSelect.addEventListener("change", () => {
  const order = sortSelect.value;
  if (order) sortFaculty(order);
});

// --- 4️⃣ Live Faculty Search ---
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const profiles = document.querySelectorAll(".faculty-profile");
  profiles.forEach(profile => {
    const name = profile.querySelector("h2").innerText.toLowerCase();
    profile.style.display = name.includes(query) ? "flex" : "none";
  });
});

showToast("✅ Faculty sorted A → Z");   //tigger

// --- 5️⃣ WhatsApp Click Event ---
const whatsapp = document.querySelector(".whatsapp");
if (whatsapp) {
  whatsapp.style.cursor = "pointer";
  whatsapp.addEventListener("click", () => {
    window.open(
      "https://wa.me/923002392756?text=Hello%20RCC!%20I%20want%20to%20know%20about%20your%20courses.",
      "_blank"
    );
  });
}

// --- 7️⃣ Toast Popup Function ---
function showToast(message) {
  // Create toast element
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  // Show animation
  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// Modify WhatsApp click event to trigger toast
if (whatsapp) {
  whatsapp.style.cursor = "pointer";
  whatsapp.addEventListener("click", () => {
    showToast("✅ Opening WhatsApp...");
    window.open(
      "https://wa.me/923002392756?text=Hello%20RCC!%20I%20want%20to%20know%20about%20your%20courses.",
      "_blank"
    );
  });
}

// --- 6️⃣ Fade-in Animation for Faculty Profiles ---
const profiles = document.querySelectorAll(".faculty-profile");
profiles.forEach(profile => {
  profile.style.opacity = "0";
  profile.style.transform = "translateY(20px)";
  profile.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

profiles.forEach(profile => observer.observe(profile));

