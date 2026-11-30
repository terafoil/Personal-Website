document.addEventListener("DOMContentLoaded", function () {
  const themeButton = document.getElementById("themeButton");
  const themeIcon = document.getElementById("themeIcon");
  const bannerImage = document.getElementById("bannerImage");

  const loadingScreen = document.getElementById("loading-screen");

  const creativeProjectsCard =
    document.getElementById("creativeProjectsCard");

  const galleryModal =
    document.getElementById("galleryModal");

  const closeGallery =
    document.getElementById("closeGallery");

  const galleryButton =
    document.querySelector(".view-gallery-button");


  // Loading screen
  window.addEventListener("load", function () {
    setTimeout(function () {
      if (loadingScreen) {
        loadingScreen.classList.add("hidden");
      }
    }, 800);
  });


  // Dark mode and PNG banner switching
  if (themeButton && themeIcon && bannerImage) {
    themeButton.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");

      const darkModeEnabled =
        document.body.classList.contains("dark-mode");

      if (darkModeEnabled) {
        themeIcon.textContent = "☾";
        bannerImage.src = "header-background-dark.png";

        themeButton.setAttribute(
          "aria-label",
          "Switch to light mode"
        );
      } else {
        themeIcon.textContent = "☼";
        bannerImage.src = "header-background-light.png";

        themeButton.setAttribute(
          "aria-label",
          "Switch to dark mode"
        );
      }
    });
  }



  function openGallery() {
    if (galleryModal) {
      galleryModal.classList.add("show");
      galleryModal.setAttribute("aria-hidden", "false");
    }
  }



  function closeGalleryPopup() {
    if (galleryModal) {
      galleryModal.classList.remove("show");
      galleryModal.setAttribute("aria-hidden", "true");
    }
  }


  if (creativeProjectsCard) {
    creativeProjectsCard.addEventListener("click", openGallery);
  }


  if (galleryButton) {
    galleryButton.addEventListener("click", function (event) {
      event.stopPropagation();
      openGallery();
    });
  }


  if (closeGallery) {
    closeGallery.addEventListener("click", closeGalleryPopup);
  }


  if (galleryModal) {
    galleryModal.addEventListener("click", function (event) {
      if (event.target === galleryModal) {
        closeGalleryPopup();
      }
    });
  }


  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeGalleryPopup();
    }
  });



  const galleryImages =
    document.querySelectorAll(".gallery-grid img");

  galleryImages.forEach(function (image) {
    image.addEventListener("error", function () {
      image.alt = "Image could not be found";
      image.style.display = "none";
      console.error("Image could not be loaded:", image.src);
    });
  });
});

const imageViewer = document.getElementById("imageViewer");
const fullScreenImage = document.getElementById("fullScreenImage");
const closeImageViewer =
  document.getElementById("closeImageViewer");

const galleryImages =
  document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(function (image) {
  image.addEventListener("click", function () {
    fullScreenImage.src = image.src;
    fullScreenImage.alt = image.alt;

    imageViewer.classList.add("show");
  });
});

closeImageViewer.addEventListener("click", function () {
  imageViewer.classList.remove("show");
});

imageViewer.addEventListener("click", function (event) {
  if (event.target === imageViewer) {
    imageViewer.classList.remove("show");
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    imageViewer.classList.remove("show");
  }
});