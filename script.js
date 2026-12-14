
document.addEventListener("DOMContentLoaded", () => {
    
    // Elements
    const hero = document.querySelector(".hero");
    const featuredCard = document.querySelector(".featured-card");
    const videoVisual = document.querySelector(".video-visual");
    const youtubeButton = document.querySelector(".yt-button");
    const footer = document.querySelector("footer");
    const backgroundGlow = document.querySelector(".background-glow");

    // Dynamic copyright year
    const copyrightText = document.querySelector("footer p");

    if (copyrightText) {
        copyrightText.innerHTML = `
            © ${new Date().getFullYear()}
            <span>SHADY SPEED</span>
            <span class="footer-separator">|</span>
            BUILT FOR SPEED.
        `;
    }

    // Initial reveal animation
    const revealElements = [hero, featuredCard, footer];

    revealElements.forEach((element, index) => {
        if (!element) return;

        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";

        element.style.transition =
            `opacity 0.7s ease ${index * 0.2}s,
             transform 0.7s ease ${index * 0.2}s`;

        requestAnimationFrame(() => {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        });
    });

    // Mouse-following background glow
    document.addEventListener("mousemove", (event) => {

        if (!backgroundGlow) return;

        const x = event.clientX;
        const y = event.clientY;

        backgroundGlow.style.left = `${x}px`;
        backgroundGlow.style.top = `${y}px`;

    });

    // Featured card 3D tilt effect
    if (featuredCard && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        featuredCard.addEventListener("mousemove", (event) => {

            const rect = featuredCard.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -2;
            const rotateY = ((x - centerX) / centerX) * 2;

            featuredCard.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

        });

        featuredCard.addEventListener("mouseleave", () => {

            featuredCard.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

        });

    }

    // Interactive video visual
    if (videoVisual) {

        videoVisual.addEventListener("click", () => {

            youtubeButton?.click();

        });

        videoVisual.style.cursor = "pointer";

        videoVisual.setAttribute("role", "link");
        videoVisual.setAttribute("tabindex", "0");
        videoVisual.setAttribute("aria-label", "Watch featured video on YouTube");

        videoVisual.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                youtubeButton?.click();

            }

        });

    }

    // YouTube button interaction
    if (youtubeButton) {

        youtubeButton.addEventListener("click", () => {

            youtubeButton.classList.add("button-clicked");

            setTimeout(() => {

                youtubeButton.classList.remove("button-clicked");

            }, 300);

        });

    }

// Latest videos entrance animation
const videoCards = document.querySelectorAll(".video-card");

if (videoCards.length) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    videoCards.forEach((card) => {

        card.classList.add("reveal-video");

        observer.observe(card);

    });

}

});
