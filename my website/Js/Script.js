document.addEventListener("DOMContentLoaded", function () {
    console.log("Website loaded successfully!");

    // Example: Simple button alert
    const learnBtn = document.querySelector(".btn-primary");
    if (learnBtn) {
        learnBtn.addEventListener("click", () => {
            alert("Thanks for exploring more about this site!");
        });
    }
});

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        // Remove 'active' from all
        document.querySelectorAll('.project-card').forEach(c => c.classList.remove('active'));
        // Add to clicked one
        card.classList.add('active');
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll(".section");

    window.addEventListener("scroll", function () {
        const scrollPos = window.scrollY + window.innerHeight / 2;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const sectionTop = window.scrollY + rect.top;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                section.classList.add("active");
            } else {
                section.classList.remove("active");
            }
        });
    });
});