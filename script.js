
document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("siteHeader");
    const drawer = document.getElementById("sideDrawer");
    const backdrop = document.getElementById("drawerBackdrop");

    const openButtons = [
        document.getElementById("drawerOpen"),
        document.getElementById("stickyMenu")
    ].filter(Boolean);

    const closeButton = document.getElementById("drawerClose");
    const serviceToggle = document.getElementById("serviceToggle");
    const serviceList = document.getElementById("serviceList");

    // Sticky header on scroll
    function updateHeader() {
        header.classList.toggle("scrolled", window.scrollY > 85);
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    // Open side drawer
    function openDrawer() {
        drawer.classList.add("open");
        backdrop.classList.add("open");

        drawer.setAttribute("aria-hidden", "false");

        openButtons.forEach(function (button) {
            button.setAttribute("aria-expanded", "true");
        });

        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    // Close side drawer
    function closeDrawer() {
        drawer.classList.remove("open");
        backdrop.classList.remove("open");

        drawer.setAttribute("aria-hidden", "true");

        openButtons.forEach(function (button) {
            button.setAttribute("aria-expanded", "false");
        });

        document.body.style.overflow = "";
    }

    openButtons.forEach(function (button) {
        button.addEventListener("click", openDrawer);
    });

    closeButton.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    // Close drawer after selecting an in-page link
    drawer.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", closeDrawer);
    });

    // Close drawer using Escape
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeDrawer();
        }
    });

    // Expand or collapse Services inside drawer
    serviceToggle.addEventListener("click", function () {
        const expanded =
            serviceToggle.getAttribute("aria-expanded") === "true";

        serviceToggle.setAttribute(
            "aria-expanded",
            String(!expanded)
        );

        serviceList.classList.toggle("open", !expanded);
    });

    // Scroll reveal animations
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, currentObserver) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        currentObserver.unobserve(entry.target);
                    }

                });

            },
            { threshold: 0.12 }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }

    // Automatically update copyright year
    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});


    // About section: reveal elements when they enter the viewport
    const aboutReveals = document.querySelectorAll(
        ".cc-about .reveal"
    );

    if ("IntersectionObserver" in window) {
        const aboutObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        aboutReveals.forEach(function (element) {
            aboutObserver.observe(element);
        });
    } else {
        aboutReveals.forEach(function (element) {
            element.classList.add("visible");
        });
    }

    // Animated statistics counters
    const counters = document.querySelectorAll(
        ".cc-about .cc-counter"
    );

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;

                    const counter = entry.target;
                    const target = Number(counter.dataset.target);
                    const duration = 1200;
                    const startTime = performance.now();

                    function updateCounter(now) {
                        const progress = Math.min(
                            (now - startTime) / duration,
                            1
                        );

                        const easedProgress =
                            1 - Math.pow(1 - progress, 3);

                        counter.textContent = Math.floor(
                            target * easedProgress
                        );

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    }

                    requestAnimationFrame(updateCounter);
                    observer.unobserve(counter);
                });
            },
            { threshold: 0.6 }
        );

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    } else {
        counters.forEach(function (counter) {
            counter.textContent = counter.dataset.target;
        });
    }
    
    // =============== SIGNATURE SERVICES ANIMATIONS ===============

    const signatureServices = document.querySelector(".cc-signature");

    if (signatureServices) {
        const revealItems = signatureServices.querySelectorAll(
            ".ccs-intro, .ccs-feature, .ccs-group-heading, " +
            ".ccs-card, .ccs-wide-card, .ccs-divider, .ccs-end"
        );

        if ("IntersectionObserver" in window) {
            const signatureObserver = new IntersectionObserver(
                function (entries, observer) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("ccs-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: 0.1,
                    rootMargin: "0px 0px -25px 0px"
                }
            );

            revealItems.forEach(function (item, index) {
                item.classList.add("ccs-reveal");

                if (
                    item.classList.contains("ccs-card") ||
                    item.classList.contains("ccs-wide-card")
                ) {
                    item.style.transitionDelay =
                        `${(index % 4) * 70}ms`;
                }

                signatureObserver.observe(item);
            });
        } else {
            revealItems.forEach(function (item) {
                item.classList.add("ccs-visible");
            });
        }
    }
    /* ============================================
   CAR CODE — INFINITE REVIEWS
============================================ */

document.addEventListener("DOMContentLoaded", function () {
    const marquee = document.getElementById("ccReviewMarquee");

    if (!marquee) return;

    const originalTrack = marquee.querySelector(
        ".cc-testimonials__track"
    );

    if (!originalTrack) return;

    // Avoid duplicating reviews more than once.
    if (marquee.dataset.initialized === "true") return;

    marquee.dataset.initialized = "true";

    // Clone the complete review track for a seamless loop.
    const duplicateTrack = originalTrack.cloneNode(true);

    duplicateTrack.setAttribute("aria-hidden", "true");

    // Prevent duplicate review content from being keyboard-focusable.
    duplicateTrack.querySelectorAll(
        "a, button, input, select, textarea, [tabindex]"
    ).forEach(function (element) {
        element.setAttribute("tabindex", "-1");
    });

    marquee.appendChild(duplicateTrack);

    // Recalculate the animation after the page layout is ready.
    function refreshReviews() {
        marquee.style.animation = "none";

        // Force the browser to recalculate the layout.
        void marquee.offsetWidth;

        if (!window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            marquee.style.animation = "";
        }
    }

    // Wait until background-independent card dimensions are available.
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(refreshReviews);
    } else {
        refreshReviews();
    }

    window.addEventListener("resize", refreshReviews);
});

document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("ccEditorialTrack");
    const viewport = document.getElementById("ccEditorialViewport");
    const slides = document.querySelectorAll(".cc-editorial__slide");
    const prevBtn = document.getElementById("ccEditorialPrev");
    const nextBtn = document.getElementById("ccEditorialNext");
    const currentText = document.getElementById("ccEditorialCurrent");
    const totalText = document.getElementById("ccEditorialTotal");
    const progress = document.getElementById("ccEditorialProgress");

    if (!track || !viewport || slides.length === 0) return;

    let currentIndex = 0;
    let autoSlide;

    if (totalText) {
        totalText.textContent = String(slides.length).padStart(2, "0");
    }

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        if (currentText) {
            currentText.textContent =
                String(currentIndex + 1).padStart(2, "0");
        }

        if (progress) {
            progress.style.width =
                `${((currentIndex + 1) / slides.length) * 100}%`;
        }
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function previousSlide() {
        showSlide(currentIndex - 1);
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlide = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    nextBtn?.addEventListener("click", function () {
        nextSlide();
        startAutoSlide();
    });

    prevBtn?.addEventListener("click", function () {
        previousSlide();
        startAutoSlide();
    });

    viewport.addEventListener("mouseenter", stopAutoSlide);
    viewport.addEventListener("mouseleave", startAutoSlide);

    showSlide(0);
    startAutoSlide();
});



document.addEventListener("DOMContentLoaded", () => {
    // Reveal elements as the user scrolls
    const elements = document.querySelectorAll(".polymer-v2 .reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        });

        elements.forEach((element) => observer.observe(element));
    } else {
        elements.forEach((element) => element.classList.add("is-visible"));
    }
});



/* =========================================
   CAR CODE / CERAMIC COATING INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* SCROLL REVEAL ANIMATIONS */
    const revealElements = document.querySelectorAll(
        ".ceramic-page .cc-reveal"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("cc-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("cc-visible");
        });
    }


    /* CERAMIC GALLERY LIGHTBOX */
    const lightbox = document.getElementById("ccLightbox");
    const lightboxImage = document.getElementById("ccLightboxImage");
    const closeButton = document.getElementById("ccLightboxClose");
    const previousButton = document.getElementById("ccLightboxPrev");
    const nextButton = document.getElementById("ccLightboxNext");
    const counter = document.getElementById("ccLightboxCounter");

    const galleryItems = Array.from(
        document.querySelectorAll(
            ".ceramic-page .cc-gallery-item"
        )
    );

    let currentImageIndex = 0;
    let previousFocus = null;

    if (
        !lightbox ||
        !lightboxImage ||
        !closeButton ||
        !previousButton ||
        !nextButton ||
        !counter ||
        galleryItems.length === 0
    ) {
        return;
    }

    function updateLightboxImage() {
        const item = galleryItems[currentImageIndex];
        const image = item.querySelector("img");

        const fullImage = item.getAttribute("data-full") ||
            image.getAttribute("src");

        lightboxImage.src = fullImage;
        lightboxImage.alt = image.getAttribute("alt") || "Ceramic coating detail";

        counter.textContent =
            String(currentImageIndex + 1).padStart(2, "0") +
            " / " +
            String(galleryItems.length).padStart(2, "0");
    }

    function openLightbox(index) {
        currentImageIndex =
            (index + galleryItems.length) % galleryItems.length;

        previousFocus = document.activeElement;

        updateLightboxImage();

        lightbox.classList.add("cc-lightbox-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        closeButton.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("cc-lightbox-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        lightboxImage.removeAttribute("src");

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }
    }

    function showPreviousImage() {
        currentImageIndex =
            (currentImageIndex - 1 + galleryItems.length) %
            galleryItems.length;

        updateLightboxImage();
    }

    function showNextImage() {
        currentImageIndex =
            (currentImageIndex + 1) % galleryItems.length;

        updateLightboxImage();
    }

    galleryItems.forEach(function (item, index) {
        item.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    closeButton.addEventListener("click", closeLightbox);
    previousButton.addEventListener("click", showPreviousImage);
    nextButton.addEventListener("click", showNextImage);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("cc-lightbox-open")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            showPreviousImage();
        }

        if (event.key === "ArrowRight") {
            showNextImage();
        }
    });

});




document.addEventListener("DOMContentLoaded", function () {
    const page = document.querySelector(".graphene-page");

    if (!page) return;

    /* SCROLL REVEAL */
    const revealItems = page.querySelectorAll(".gr-reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries, observerInstance) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("gr-visible");
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealItems.forEach(function (item) {
            observer.observe(item);
        });
    } else {
        revealItems.forEach(function (item) {
            item.classList.add("gr-visible");
        });
    }

    /* GALLERY LIGHTBOX */
    const lightbox = document.getElementById("grLightbox");
    const lightboxImage = document.getElementById("grLightboxImage");
    const closeButton = document.getElementById("grLightboxClose");
    const prevButton = document.getElementById("grLightboxPrev");
    const nextButton = document.getElementById("grLightboxNext");
    const counter = document.getElementById("grLightboxCounter");
    const galleryItems = Array.from(
        page.querySelectorAll(".gr-gallery-item")
    );

    if (!lightbox || !lightboxImage || galleryItems.length === 0) return;

    let currentIndex = 0;
    let previousFocus = null;

    function showImage(index) {
        currentIndex = (index + galleryItems.length) % galleryItems.length;

        const selectedItem = galleryItems[currentIndex];
        const imageUrl = selectedItem.dataset.grImage;
        const thumbnail = selectedItem.querySelector("img");

        lightboxImage.src = imageUrl;
        lightboxImage.alt = thumbnail
            ? thumbnail.alt
            : "Graphene coating gallery image";

        counter.textContent =
            String(currentIndex + 1).padStart(2, "0") +
            " / " +
            String(galleryItems.length).padStart(2, "0");
    }

    function openLightbox(index) {
        previousFocus = document.activeElement;
        showImage(index);

        lightbox.classList.add("gr-lightbox-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        closeButton.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("gr-lightbox-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        lightboxImage.removeAttribute("src");

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    galleryItems.forEach(function (item, index) {
        item.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    prevButton.addEventListener("click", function () {
        showImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showImage(currentIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("gr-lightbox-open")) return;

        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            showImage(currentIndex - 1);
        } else if (event.key === "ArrowRight") {
            showImage(currentIndex + 1);
        }
    });
});



document.addEventListener("DOMContentLoaded", function () {
    const page = document.querySelector(".boron-page");

    if (!page) return;

    /* SCROLL REVEAL */
    const revealElements = page.querySelectorAll(".bg-reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("bg-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("bg-visible");
        });
    }

    /* GALLERY LIGHTBOX */
    const lightbox = page.querySelector("#bgLightbox");
    const lightboxImage = page.querySelector("#bgLightboxImage");
    const closeButton = page.querySelector("#bgLightboxClose");
    const previousButton = page.querySelector("#bgLightboxPrev");
    const nextButton = page.querySelector("#bgLightboxNext");
    const counter = page.querySelector("#bgLightboxCounter");

    const galleryItems = Array.from(
        page.querySelectorAll(".bg-gallery-item")
    );

    if (
        !lightbox ||
        !lightboxImage ||
        !closeButton ||
        !previousButton ||
        !nextButton ||
        !counter ||
        !galleryItems.length
    ) {
        return;
    }

    let currentIndex = 0;
    let lastFocusedElement = null;

    function displayImage(index) {
        currentIndex =
            (index + galleryItems.length) % galleryItems.length;

        const item = galleryItems[currentIndex];
        const image = item.querySelector("img");

        lightboxImage.src = item.dataset.bgImage;
        lightboxImage.alt = image
            ? image.alt
            : "Boron graphene coating gallery image";

        counter.textContent =
            String(currentIndex + 1).padStart(2, "0") +
            " / " +
            String(galleryItems.length).padStart(2, "0");
    }

    function openLightbox(index) {
        lastFocusedElement = document.activeElement;

        displayImage(index);
        lightbox.classList.add("bg-lightbox-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        closeButton.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("bg-lightbox-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        lightboxImage.removeAttribute("src");

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    galleryItems.forEach(function (item, index) {
        item.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    previousButton.addEventListener("click", function () {
        displayImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        displayImage(currentIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("bg-lightbox-open")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            displayImage(currentIndex - 1);
        } else if (event.key === "ArrowRight") {
            displayImage(currentIndex + 1);
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const page = document.querySelector(".interior-v2");
    if (!page) return;

    // Reveal sections as they enter the viewport.
    const revealItems = page.querySelectorAll(
        ".iv2-intro, .iv2-photo-story-caption, .iv2-section-title, " +
        ".iv2-service-row, .iv2-before-heading, .iv2-ba-item, " +
        ".iv2-products-heading, .iv2-product, .iv2-workshop-content, " +
        ".iv2-process-heading, .iv2-process-grid article, " +
        ".iv2-videos-heading, .iv2-feature-video, .iv2-video-list article, " +
        ".iv2-gallery-heading, .iv2-gallery-grid, .iv2-final-content"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("iv2-revealed");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        revealItems.forEach(function (item) {
            item.classList.add("iv2-animate");
            revealObserver.observe(item);
        });
    }

    // Only play one video from the video library at a time.
    const videos = page.querySelectorAll(".iv2-videos video");

    videos.forEach(function (video) {
        video.addEventListener("play", function () {
            videos.forEach(function (other) {
                if (other !== video) other.pause();
            });
        });
    });

    // Gallery lightbox.
    const lightbox = document.getElementById("iv2Lightbox");
    const lightboxImage = document.getElementById("iv2LightboxImage");
    const closeButton = document.getElementById("iv2Close");
    const previousButton = document.getElementById("iv2Prev");
    const nextButton = document.getElementById("iv2Next");
    const count = document.getElementById("iv2Count");
    const galleryButtons = Array.from(
        page.querySelectorAll(".iv2-gallery-grid button[data-full]")
    );

    if (!lightbox || !lightboxImage || !galleryButtons.length) return;

    let currentIndex = 0;
    let previousFocus = null;

    function showImage(index) {
        currentIndex = (index + galleryButtons.length) % galleryButtons.length;

        const button = galleryButtons[currentIndex];
        const thumbnail = button.querySelector("img");

        lightboxImage.src = button.dataset.full;
        lightboxImage.alt = thumbnail ? thumbnail.alt : "Interior detail image";

        count.textContent =
            String(currentIndex + 1).padStart(2, "0") +
            " / " +
            String(galleryButtons.length).padStart(2, "0");
    }

    function openLightbox(index) {
        previousFocus = document.activeElement;
        showImage(index);

        lightbox.classList.add("iv2-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        closeButton.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("iv2-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        lightboxImage.removeAttribute("src");

        if (previousFocus) previousFocus.focus();
    }

    galleryButtons.forEach(function (button, index) {
        button.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    previousButton.addEventListener("click", function () {
        showImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showImage(currentIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("iv2-open")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showImage(currentIndex - 1);
        if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const page = document.querySelector(".underbody-new");

    if (!page) return;

    /* 1. Scroll reveal */
    const revealItems = page.querySelectorAll(".un-reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("un-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("un-visible"));
    }

    /* 2. Gallery lightbox */
    const galleryButtons = [
        ...page.querySelectorAll(".un-gallery-item[data-full]")
    ];

    const lightbox = page.querySelector("#unLightbox");
    const lightboxImage = page.querySelector("#unLightboxImage");
    const lightboxCount = page.querySelector("#unLightboxCount");
    const closeButton = page.querySelector("#unLightboxClose");
    const prevButton = page.querySelector("#unLightboxPrev");
    const nextButton = page.querySelector("#unLightboxNext");

    let activeIndex = 0;
    let previousFocus = null;

    function updateLightbox() {
        if (!galleryButtons.length) return;

        const button = galleryButtons[activeIndex];
        const thumbnail = button.querySelector("img");
        const fullImage = button.dataset.full;

        lightboxImage.src = fullImage;
        lightboxImage.alt = thumbnail
            ? thumbnail.alt
            : "Underbody service photograph";

        lightboxCount.textContent =
            `${String(activeIndex + 1).padStart(2, "0")} / ` +
            `${String(galleryButtons.length).padStart(2, "0")}`;
    }

    function openLightbox(index) {
        if (!lightbox || !galleryButtons.length) return;

        previousFocus = document.activeElement;
        activeIndex = (index + galleryButtons.length) % galleryButtons.length;

        updateLightbox();
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;

        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        lightboxImage.removeAttribute("src");

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }
    }

    function showPrevious() {
        activeIndex =
            (activeIndex - 1 + galleryButtons.length) % galleryButtons.length;
        updateLightbox();
    }

    function showNext() {
        activeIndex = (activeIndex + 1) % galleryButtons.length;
        updateLightbox();
    }

    galleryButtons.forEach((button, index) => {
        button.addEventListener("click", () => openLightbox(index));
    });

    closeButton?.addEventListener("click", closeLightbox);
    prevButton?.addEventListener("click", showPrevious);
    nextButton?.addEventListener("click", showNext);

    lightbox?.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox?.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            showPrevious();
        } else if (event.key === "ArrowRight") {
            showNext();
        }
    });

    /* 3. FAQ accordion — one open answer at a time */
    const faqItems = page.querySelectorAll(".un-faq-items details");

    faqItems.forEach((item) => {
        item.addEventListener("toggle", () => {
            if (!item.open) return;

            faqItems.forEach((otherItem) => {
                if (otherItem !== item) {
                    otherItem.open = false;
                }
            });
        });
    });
});



document.addEventListener("DOMContentLoaded", () => {
    const page = document.querySelector(".cd-page");

    if (!page) return;

    /* =========================================
       1. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealItems = page.querySelectorAll(".cd-reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("cd-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -25px 0px"
            }
        );

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("cd-visible"));
    }

    /* =========================================
       2. CONTINUOUS AUTO-PLAY VIDEOS
       Muted + loop + inline, without controls
    ========================================= */

    const videos = [...page.querySelectorAll(".cd-auto-video")];

    videos.forEach((video) => {
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;
        video.controls = false;
        video.removeAttribute("controls");

        video.addEventListener("contextmenu", (event) => {
            event.preventDefault();
        });

        video.addEventListener("loadeddata", () => {
            video.classList.add("cd-video-loaded");
        });

        video.addEventListener("error", () => {
            console.warn("Could not load video:", video.currentSrc);
        });
    });

    function startVideo(video) {
        if (!video || !video.isConnected) return;

        video.muted = true;

        const playRequest = video.play();

        if (playRequest && typeof playRequest.catch === "function") {
            playRequest.catch(() => {
                // Browsers may delay autoplay until resources are available.
                // Retry when the video enters the viewport again.
            });
        }
    }

    if ("IntersectionObserver" in window) {
        const videoObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const video = entry.target;

                    if (entry.isIntersecting) {
                        startVideo(video);
                    } else {
                        video.pause();
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: "100px 0px"
            }
        );

        videos.forEach((video) => videoObserver.observe(video));
    } else {
        videos.forEach(startVideo);
    }

    // Attempt playback on initial load.
    videos.forEach(startVideo);

    /* =========================================
       3. OPTIONAL: RESTART VIDEO AFTER TAB RETURN
    ========================================= */

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            videos.forEach((video) => video.pause());
            return;
        }

        videos.forEach((video) => {
            const rect = video.getBoundingClientRect();
            const visible =
                rect.bottom > 0 &&
                rect.top < window.innerHeight;

            if (visible) {
                startVideo(video);
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const items = Array.from(
        document.querySelectorAll(".cc-gallery-item")
    );

    const lightbox = document.getElementById("ccGalleryLightbox");
    const popupImage = document.getElementById("ccGalleryPopupImage");
    const closeBtn = document.getElementById("ccGalleryClose");
    const prevBtn = document.getElementById("ccGalleryPrev");
    const nextBtn = document.getElementById("ccGalleryNext");
    const count = document.getElementById("ccGalleryPopupCount");

    // Stop if this page doesn't contain the gallery popup.
    if (!items.length || !lightbox || !popupImage) return;

    let current = 0;
    let lastFocusedElement = null;

    function displayImage(index) {
        current = (index + items.length) % items.length;

        const thumbnail = items[current].querySelector("img");
        if (!thumbnail) return;

        // Use the full image URL, or data-full if provided.
        popupImage.src =
            items[current].dataset.full ||
            thumbnail.dataset.full ||
            thumbnail.src;

        popupImage.alt = thumbnail.alt || "Gallery image";

        if (count) {
            count.textContent =
                `${current + 1} / ${items.length}`;
        }
    }

    function openPopup(index) {
        lastFocusedElement = document.activeElement;
        displayImage(index);

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        if (closeBtn) closeBtn.focus();
    }

    function closePopup() {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        popupImage.removeAttribute("src");

        if (lastFocusedElement) lastFocusedElement.focus();
    }

    items.forEach(function (item, index) {
        item.addEventListener("click", function () {
            openPopup(index);
        });

        item.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openPopup(index);
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", closePopup);
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            displayImage(current - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            displayImage(current + 1);
        });
    }

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closePopup();
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("is-open")) return;

        if (event.key === "Escape") closePopup();
        if (event.key === "ArrowLeft") displayImage(current - 1);
        if (event.key === "ArrowRight") displayImage(current + 1);
    });
});

/* =========================================
   CAR CODE — CONTACT PAGE INTERACTIONS
   No contact form or email form.
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {
  const contactPage = document.querySelector(".cc-contact");

  if (!contactPage) return;

  // Smooth scrolling for internal contact-page links
  contactPage.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "start"
        });
      }
    });
  });

  // Reveal selected sections as they enter the viewport
  const revealItems = contactPage.querySelectorAll(
    ".cc-contact-heading, .cc-contact-grid, .cc-hours-inner, " +
    ".cc-location-heading, .cc-map-frame, .cc-contact-cta-inner"
  );

  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const revealStyle = document.createElement("style");

    revealStyle.textContent = `
      .cc-contact .cc-reveal-ready {
        opacity: 0;
        transform: translateY(22px);
        transition:
          opacity .65s ease,
          transform .65s ease;
      }

      .cc-contact .cc-reveal-ready.cc-revealed {
        opacity: 1;
        transform: translateY(0);
      }
    `;

    document.head.appendChild(revealStyle);

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("cc-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealItems.forEach(function (item) {
      item.classList.add("cc-reveal-ready");
      observer.observe(item);
    });
  }
});
