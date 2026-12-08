// 1. Lift Cap & Spray Mist Animation
const sprayBtn = document.getElementById("spray-btn");
const heroStage = document.getElementById("hero-stage");
const stageStatus = document.getElementById("stage-status");

if (sprayBtn && heroStage) {
  sprayBtn.addEventListener("click", () => {
    heroStage.classList.add("lifted", "spraying");
    if (stageStatus) {
      stageStatus.textContent = "CAP LIFTED • MICRO-MIST RELEASED";
    }
    setTimeout(() => {
      heroStage.classList.remove("spraying");
    }, 900);
    setTimeout(() => {
      heroStage.classList.remove("lifted");
      if (stageStatus) {
        stageStatus.textContent = "SOLAR AMBER — 100ML EXTRAIT";
      }
    }, 2000);
  });
}

// 2. Giant Scent Note Switcher (OUD / BERGAMOT / SANDALWOOD / JASMINE)
const noteChips = document.querySelectorAll(".note-chip");
const giantNote = document.getElementById("giant-note");
const noteDesc = document.getElementById("note-desc");
const noteCode = document.getElementById("note-code");
const notePoly = document.querySelector("#note-svg polygon");

noteChips.forEach((chip, idx) => {
  chip.addEventListener("click", () => {
    noteChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    const note = chip.getAttribute("data-note");
    const desc = chip.getAttribute("data-desc");
    const accent = chip.getAttribute("data-accent");

    if (giantNote) giantNote.textContent = note;
    if (noteDesc) noteDesc.textContent = desc;
    if (noteCode) noteCode.textContent = `0${idx + 1}`;
    if (notePoly) notePoly.setAttribute("fill", accent);
  });
});

// 3. Scroll Reveal Observer
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// 4. Products Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const itemCards = document.querySelectorAll(".item-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");

    itemCards.forEach((card) => {
      const cat = card.getAttribute("data-cat");
      card.style.display = filter === "all" || filter === cat ? "block" : "none";
    });
  });
});

// 5. Lab Booking Form
const labForm = document.getElementById("lab-form");
const labStatus = document.getElementById("lab-status");

if (labForm && labStatus) {
  labForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const clientName = document.getElementById("client-name").value.trim();
    const dropChoice = document.getElementById("drop-choice").value;
    labStatus.style.color = "#B8FF2C";
    labStatus.textContent = `Locked in for ${clientName} — ${dropChoice}.`;
    labForm.reset();
  });
}
