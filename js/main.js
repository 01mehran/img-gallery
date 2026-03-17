import { locations } from "./locations.js";

// select elements;
const selectedImg = document.getElementById("selected-img");
const imagesList = document.getElementById("img-list");

locations.forEach((location) => {
  const img = document.createElement("img");
  img.src = location.src;
  img.alt = "iranian-palace";

  img.addEventListener("click", () => {
    selectedImg.src = location.src;
    selectedImg.classList.add("image-animate");

    setTimeout(() => {
      selectedImg.classList.remove("image-animate");
    }, 500);
  });

  imagesList.appendChild(img);
});

// default selected image;
selectedImg.src = locations[0].src;
