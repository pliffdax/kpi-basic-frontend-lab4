const firstIndex = 2;
const secondIndex = 3;

const firstElement = document.getElementById(`element${firstIndex}`);
const secondElement = document.querySelector(`#element${secondIndex}`);

function toggleHighlight(element) {
  element.classList.toggle("highlight");
}

firstElement?.addEventListener("click", () => toggleHighlight(firstElement));
secondElement?.addEventListener("click", () => toggleHighlight(secondElement));

const imageContainer = document.getElementById("image-container");
const addBtn = document.getElementById("addImageBtn");
const increaseBtn = document.getElementById("increaseImageBtn");
const decreaseBtn = document.getElementById("decreaseImageBtn");
const removeBtn = document.getElementById("removeImageBtn");

let currentWidth = 700;
const step = 50;
const maxWidth = 1000;
const minWidth = 200;

function createImage() {
  const img = document.createElement("img");
  img.id = "banskoImage";
  img.src = "./bansko.jpg";
  img.alt = "Гірськолижний курорт Банско";
  img.width = currentWidth;
  return img;
}

addBtn.addEventListener("click", function () {
  let img = document.getElementById("banskoImage");
  if (!img) {
    img = createImage();
    imageContainer.innerHTML = "";
    imageContainer.appendChild(img);
  }
});

increaseBtn.addEventListener("click", function () {
  const img = document.getElementById("banskoImage");
  if (!img) return;
  if (currentWidth + step <= maxWidth) {
    currentWidth += step;
    img.width = currentWidth;
  }
});

decreaseBtn.addEventListener("click", function () {
  const img = document.getElementById("banskoImage");
  if (!img) return;
  if (currentWidth - step >= minWidth) {
    currentWidth -= step;
    img.width = currentWidth;
  }
});

removeBtn.addEventListener("click", function () {
  const img = document.getElementById("banskoImage");
  if (img) img.remove();
});
