let currentIndex = 0;

const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");


function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = "flex";
    showImage();
}


function closeLightbox() {
    lightbox.style.display = "none";
}


function showImage() {
    lightboxImg.src = images[currentIndex].src;
}


function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
}


function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
}


function filterSelection(category, btn) {

    const boxes = document.querySelectorAll(".image-box");

    boxes.forEach(box => {
        if (category === "all" || box.classList.contains(category)) {
            box.style.display = "block";
        } else {
            box.style.display = "none";
        }
    });

   
    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.remove("active");
    });

    btn.classList.add("active");

    /* Scroll Gallery to Top */
    document.querySelector(".gallery").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


document.addEventListener("keydown", function (e) {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {
            nextImage();
        }

        if (e.key === "ArrowLeft") {
            prevImage();
        }

        if (e.key === "Escape") {
            closeLightbox();
        }
    }
});


setInterval(() => {
    if (lightbox.style.display === "flex") {
        nextImage();
    }
}, 3000);