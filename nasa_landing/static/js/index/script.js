import Slide from "./Slide.js";

async function loadSlides() {
    const response = await fetch("/slider", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });

    return response.json();
}

let slides = [];

document.addEventListener("DOMContentLoaded", function () {
    const sliderBox = document.querySelector(".slaiderBlock").querySelector(".wrapper");
    const slidesObjects = [];
    loadSlides().then((slides) => {
        slides = slides.slides;
        slides.sort((a, b) => a.order - b.order);
        console.log(slides);
        slides.forEach(slide => {
            slidesObjects.push(new Slide(slide.thumbnail_url, slide.image_url, "slaiderBlock__image", "slaiderBlock__selectedImage", "slide"));
        });
        sliderBox.appendChild(slidesObjects[0].getBig());
    });
});