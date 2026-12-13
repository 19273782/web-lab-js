const gallery = document.getElementById("gallery");
const selectedName = document.getElementById("selected-name");
const btnUp = document.getElementById("btn-up");
const btnDown = document.getElementById("btn-down");
const paramsForm = document.getElementById("params-form");

const widthInput = document.getElementById("img-width");
const heightInput = document.getElementById("img-height");
const borderInput = document.getElementById("img-border");
const altInput = document.getElementById("img-alt");

let selectedItem = gallery.querySelector(".gallery-item.active");

function syncControls(item) {
    const img = item.querySelector("img");
    const currentWidth = parseInt(img.style.width, 10) || img.width;
    const currentHeight = parseInt(img.style.height, 10) || img.height;
    const currentBorder = img.style.borderWidth ? parseInt(img.style.borderWidth, 10) : 2;

    selectedName.textContent = item.dataset.title;
    widthInput.value = currentWidth;
    heightInput.value = currentHeight;
    borderInput.value = currentBorder;
    altInput.value = img.alt;
}

gallery.addEventListener("click", (event) => {
    const item = event.target.closest(".gallery-item");
    if (!item) return;

    if (selectedItem) {
        selectedItem.classList.remove("active");
    }
    selectedItem = item;
    selectedItem.classList.add("active");
    syncControls(selectedItem);
});

btnUp.addEventListener("click", () => {
    if (selectedItem && selectedItem.previousElementSibling) {
        gallery.insertBefore(selectedItem, selectedItem.previousElementSibling);
    }
});

btnDown.addEventListener("click", () => {
    if (selectedItem && selectedItem.nextElementSibling) {
        gallery.insertBefore(selectedItem.nextElementSibling, selectedItem);
    }
});

paramsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selectedItem) return;

    const img = selectedItem.querySelector("img");
    const caption = selectedItem.querySelector(".alt-caption");

    const w = Math.max(80, Math.min(500, Number(widthInput.value) || 260));
    const h = Math.max(60, Math.min(400, Number(heightInput.value) || 150));
    const b = Math.max(0, Math.min(20, Number(borderInput.value) || 0));
    const altText = altInput.value.trim() || "Зображення галереї";

    img.width = w;
    img.height = h;
    img.style.width = `${w}px`;
    img.style.height = `${h}px`;
    img.style.borderWidth = `${b}px`;
    img.alt = altText;

    caption.textContent = `alt: «${altText}» (${w}×${h} px, рамка ${b} px)`;
});

if (selectedItem) {
    syncControls(selectedItem);
}
