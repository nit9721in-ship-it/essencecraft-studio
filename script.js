document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile navigation menu toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });
    }

    // 2. Hero image slider using modular arithmetic and setInterval
    const slides = [
        {
            src: "./images/velvet-oud.webp",
            alt: "Velvet Oud 50ml perfume bottle [TO REPLACE]",
            caption: "Velvet Oud — Woody & Warm (50ml)"
        },
        {
            src: "./images/citrus-breeze.webp",
            alt: "Citrus Breeze 50ml perfume bottle [TO REPLACE]",
            caption: "Citrus Breeze — Fresh & Zesty (50ml)"
        },
        {
            src: "./images/midnight-rose.webp",
            alt: "Midnight Rose 50ml perfume bottle [TO REPLACE]",
            caption: "Midnight Rose — Floral & Spicy (50ml)"
        },
        {
            src: "./images/amber-vanilla.webp",
            alt: "Amber Vanilla 50ml perfume bottle [TO REPLACE]",
            caption: "Amber Vanilla — Sweet & Musk (50ml)"
        }
    ];

    const heroSlideImage = document.getElementById("heroSlideImage");
    const heroSlideCaption = document.getElementById("heroSlideCaption");
    const prevSlideBtn = document.getElementById("prevSlideBtn");
    const nextSlideBtn = document.getElementById("nextSlideBtn");
    let currentSlideIndex = 0;

    function showSlide(index) {
        currentSlideIndex = (index + slides.length) % slides.length;
        const activeSlide = slides[currentSlideIndex];
        heroSlideImage.setAttribute("src", activeSlide.src);
        heroSlideImage.setAttribute("alt", activeSlide.alt);
        heroSlideCaption.textContent = activeSlide.caption;
    }

    if (heroSlideImage && heroSlideCaption && prevSlideBtn && nextSlideBtn) {
        prevSlideBtn.addEventListener("click", function () {
            showSlide(currentSlideIndex - 1);
        });

        nextSlideBtn.addEventListener("click", function () {
            showSlide(currentSlideIndex + 1);
        });

        setInterval(function () {
            showSlide(currentSlideIndex + 1);
        }, 4500);
    }

    // 3. Product category filter on products.html
    const filterButtons = document.querySelectorAll(".btn-filter");
    const perfumeCards = document.querySelectorAll(".perfume-card");

    if (filterButtons.length > 0 && perfumeCards.length > 0) {
        for (const button of filterButtons) {
            button.addEventListener("click", function () {
                const selectedCategory = button.getAttribute("data-category");

                for (const btn of filterButtons) {
                    btn.classList.remove("active-filter");
                }
                button.classList.add("active-filter");

                for (const card of perfumeCards) {
                    const cardCategory = card.getAttribute("data-category");
                    if (selectedCategory === "all" || cardCategory === selectedCategory) {
                        card.style.display = "flex";
                    } else {
                        card.style.display = "none";
                    }
                }
            });
        }
    }

    // 4. Scent inquiry form validation on about.html
    const inquiryForm = document.getElementById("scentInquiryForm");
    const clearFormBtn = document.getElementById("clearFormBtn");
    const formMessage = document.getElementById("formMessage");

    if (inquiryForm && formMessage) {
        inquiryForm.addEventListener("submit", function (event) {
            const nameInput = document.getElementById("customerName");
            const emailInput = document.getElementById("customerEmail");
            const bottleInput = document.getElementById("bottleCount");
            const confirmBox = document.getElementById("confirmDetails");

            const cleanName = nameInput.value.trim();
            const cleanEmail = emailInput.value.trim();
            const bottles = parseInt(bottleInput.value, 10);

            if (cleanName.length < 2) {
                event.returnValue = false;
                formMessage.textContent = "Please enter at least 2 characters for your name.";
                return;
            }

            if (cleanEmail.indexOf("@") === -1 || cleanEmail.indexOf(".") === -1) {
                event.returnValue = false;
                formMessage.textContent = "Please enter a valid email address.";
                return;
            }

            if (isNaN(bottles) || bottles < 1 || bottles > 10) {
                event.returnValue = false;
                formMessage.textContent = "Please enter a bottle count between 1 and 10.";
                return;
            }

            if (!confirmBox.checked) {
                event.returnValue = false;
                formMessage.textContent = "Please tick the confirmation box before sending.";
                return;
            }

            formMessage.textContent = "Inquiry checked for " + cleanName + " (" + bottles + " bottle(s)). Opening your mail client...";
        });
    }

    if (clearFormBtn && inquiryForm && formMessage) {
        clearFormBtn.addEventListener("click", function () {
            inquiryForm.reset();
            formMessage.textContent = "Form cleared.";
        });
    }
});
