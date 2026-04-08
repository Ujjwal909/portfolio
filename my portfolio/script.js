document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});
window.addEventListener("scroll", () => {
    document.querySelectorAll("section").forEach(sec => {
        const position = sec.getBoundingClientRect().top;
        if(position < window.innerHeight - 100){
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});