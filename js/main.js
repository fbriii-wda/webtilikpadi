const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

function closeNavigation(returnFocus) {
    if (!menuButton || !navigation) return;

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Buka menu navigasi");
    navigation.classList.remove("is-open");

    if (returnFocus) menuButton.focus();
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Buka menu navigasi" : "Tutup menu navigasi");
        navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => closeNavigation(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
            closeNavigation(true);
        }
    });

    document.addEventListener("click", (event) => {
        if (
            menuButton.getAttribute("aria-expanded") === "true" &&
            !navigation.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeNavigation(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) closeNavigation(false);
    });
}

const yearLabel = document.querySelector("#current-year");
if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

const phoneMockup = document.querySelector(".phone-mockup");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (phoneMockup && !reduceMotion) {
    let isScrolling = false;
    let scrollEndTimer;
    let swayAnimation;

    function swayPhone() {
        swayAnimation = phoneMockup.animate(
            [
                { transform: "rotate(0deg) translateX(0)" },
                { transform: "rotate(-2deg) translateX(-3px)", offset: 0.3 },
                { transform: "rotate(2deg) translateX(3px)", offset: 0.7 },
                { transform: "rotate(0deg) translateX(0)" },
            ],
            { duration: 1100, easing: "ease-in-out" }
        );

        swayAnimation.finished.then(() => {
            if (isScrolling) swayPhone();
        });
    }

    window.addEventListener(
        "scroll",
        () => {
            const bounds = phoneMockup.getBoundingClientRect();
            if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

            if (!isScrolling) {
                isScrolling = true;
                if (!swayAnimation || swayAnimation.playState !== "running") swayPhone();
            }

            window.clearTimeout(scrollEndTimer);
            scrollEndTimer = window.setTimeout(() => {
                isScrolling = false;
            }, 180);
        },
        { passive: true }
    );
}
