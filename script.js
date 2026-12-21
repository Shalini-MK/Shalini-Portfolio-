const galleryImages = document.querySelectorAll(".project-gallery img");
const viewer = document.getElementById("image-viewer");
const expandedImage = document.getElementById("expanded-image");
const closeViewer = document.getElementById("close-viewer");

galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        viewer.style.display = "flex";
        expandedImage.src = image.src;
    });
});

closeViewer.addEventListener("click", () => {
    viewer.style.display = "none";
});

viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
        viewer.style.display = "none";
    }
});
const galleryImages = document.querySelectorAll(".project-gallery img");
const viewer = document.getElementById("image-viewer");
const expandedImage = document.getElementById("expanded-image");
const closeViewer = document.getElementById("close-viewer");

galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        viewer.style.display = "flex";
        expandedImage.src = image.src;
    });
});

closeViewer.addEventListener("click", () => {
    viewer.style.display = "none";
});

viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
        viewer.style.display = "none";
    }
});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});