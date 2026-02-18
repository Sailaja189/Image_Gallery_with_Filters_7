const buttons = document.querySelectorAll(".buttons button");
const cards = document.querySelectorAll(".card");
const search = document.getElementById("searchInput");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const close = document.getElementById("close");
let category = "all";
buttons.forEach(btn => {
    btn.onclick = function () {
        document.querySelector(".active").classList.remove("active");
        this.classList.add("active");
        category = this.dataset.category;
        filterItems();
    };
});
search.onkeyup = filterItems;
function filterItems() {
    const text = search.value.toLowerCase();
    cards.forEach(card => {
        const matchCategory =
            category === "all" || card.dataset.category === category;
        const matchSearch =
            card.dataset.title.toLowerCase().includes(text);
        card.style.display =
            (matchCategory && matchSearch) ? "block" : "none";
    });
}
cards.forEach(card => {
    card.onclick = function () {
        modal.style.display = "block";
        modalImg.src = this.querySelector("img").src;
    };
});
close.onclick = () => modal.style.display = "none";
window.onclick = (e) => {
    if (e.target == modal) modal.style.display = "none";
};