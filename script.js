const pulseBtn = document.getElementById("pulse-btn");
const heroFrame = document.getElementById("hero-frame");

if (pulseBtn && heroFrame) {
  pulseBtn.addEventListener("click", () => {
    heroFrame.classList.add("pulse");
    setTimeout(() => heroFrame.classList.remove("pulse"), 700);
  });
}

const moodBtns = document.querySelectorAll(".mood-btn");
const spotTitle = document.getElementById("spot-title");
const spotNotes = document.getElementById("spot-notes");
const spotDesc = document.getElementById("spot-desc");
const spotImg = document.getElementById("spot-img");
const heroImg = document.getElementById("hero-img");
const heroLabel = document.getElementById("hero-label");

moodBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    moodBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const title = btn.getAttribute("data-title");
    const notes = btn.getAttribute("data-notes");
    const desc = btn.getAttribute("data-desc");
    const img = btn.getAttribute("data-img");

    if (spotTitle) spotTitle.textContent = title;
    if (spotNotes) spotNotes.textContent = notes;
    if (spotDesc) spotDesc.textContent = desc;
    if (spotImg && img) {
      spotImg.src = img;
      spotImg.alt = title;
    }
    if (heroImg && img) {
      heroImg.src = img;
      heroImg.alt = `${title} — ${notes}`;
    }
    if (heroLabel) {
      heroLabel.textContent = `${title} • ${notes}`;
    }
  });
});

const filterBtns = document.querySelectorAll(".filter-btn");
const filterItems = document.querySelectorAll(".filter-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    filterItems.forEach((item) => {
      const cat = item.getAttribute("data-cat");
      item.style.display = filter === "all" || filter === cat ? "flex" : "none";
    });
  });
});

const reserveForm = document.getElementById("reserve-form");
const formMsg = document.getElementById("form-msg");

if (reserveForm && formMsg) {
  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const flacon = document.getElementById("flacon").value;
    formMsg.textContent = `Request noted for ${name} — ${flacon}.`;
    reserveForm.reset();
  });
}
