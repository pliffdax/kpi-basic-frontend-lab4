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

const baseImage = document.getElementById("banskoImage");
let currentWidth = baseImage ? baseImage.width : 700;

const step = 50;
const maxWidth = 1000;
const minWidth = 200;

function createImage() {
  const img = document.createElement("img");
  img.src = "./bansko.jpg";
  img.alt = "Гірськолижний курорт Банско";
  img.width = currentWidth;
  return img;
}

function syncWidthForAllImages() {
  const images = imageContainer.querySelectorAll("img");
  images.forEach((img) => {
    img.width = currentWidth;
  });
}

addBtn.addEventListener("click", function () {
  const newImg = createImage();
  imageContainer.appendChild(newImg);
});

increaseBtn.addEventListener("click", function () {
  const images = imageContainer.querySelectorAll("img");
  if (!images.length) return;

  if (currentWidth + step <= maxWidth) {
    currentWidth += step;
    syncWidthForAllImages();
  }
});

decreaseBtn.addEventListener("click", function () {
  const images = imageContainer.querySelectorAll("img");
  if (!images.length) return;

  if (currentWidth - step >= minWidth) {
    currentWidth -= step;
    syncWidthForAllImages();
  }
});

removeBtn.addEventListener("click", function () {
  const lastImg = imageContainer.querySelector("img:last-of-type");
  if (lastImg) {
    lastImg.remove();
  }
});
