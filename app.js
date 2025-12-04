// Reveal animation on scroll
document.addEventListener("DOMContentLoaded", function () {
    const revealEls = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.25 }
    );

    revealEls.forEach((el) => observer.observe(el));
});

// Simple parallax effect on poster
(function () {
    const frame = document.getElementById("posterFrame");
    if (!frame) return;

    frame.addEventListener("mousemove", (e) => {
        const rect = frame.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const rotateX = y * -6;
        const rotateY = x * 6;

        frame.style.transform = `
            perspective(900px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-2px)
        `;
    });

    frame.addEventListener("mouseleave", () => {
        frame.style.transform =
            "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
})();

