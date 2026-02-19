const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
document.addEventListener("click", e => {
    if (e.target.dataset.category) {
        document.querySelector(".active").classList.remove("active");
        e.target.classList.add("active");
        show();
    }
    if (e.target.closest(".card")) {
        modal.style.display = "block";
        modalImg.src = e.target.closest(".card").querySelector("img").src;
    }
    if (e.target.id === "close" || e.target === modal)
        modal.style.display = "none";
});
document.getElementById("searchInput").onkeyup = show;
function show() {
    const category =
        document.querySelector(".active").dataset.category;
    const text =
        document.getElementById("searchInput").value.toLowerCase();
    cards.forEach(card => {
        card.style.display =
            ((category === "all" || card.dataset.category === category) &&
            card.dataset.title.includes(text))
            ? "block" : "none";
    });
}