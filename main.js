// data;
const locations = [
  {
    id: 1,
    src: "./images/img-1.jpg",
  },
  {
    id: 2,
    src: "./images/img-2.jpg",
  },
  {
    id: 3,
    src: "./images/img-3.jpg",
  },
  {
    id: 4,
    src: "./images/img-4.jpg",
  },
  {
    id: 5,
    src: "./images/img-5.jpg",
  },
];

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
    }, 1000);
  });

  imagesList.appendChild(img);
});

// default selected image;
selectedImg.src = locations[0].src;
