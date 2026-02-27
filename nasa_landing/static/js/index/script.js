import Slide from "./Slide.js";

async function loadSlides() {
    const response = await fetch("/slider", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });
    if (!response.ok) {
        console.error("Ошибка загрузки слайдов");
        return {
            slides: []
        }
    }
    return response.json();
}

let slides = [];
const sliderBtnLeft = document.createElement("img");
sliderBtnLeft.src = "/static/images/move-left.svg";
sliderBtnLeft.classList.add("slaiderBlock__btnLeft");

const sliderBtnRight = document.createElement("img");
sliderBtnRight.src = "/static/images/move-right.svg";
sliderBtnRight.classList.add("slaiderBlock__btnRight");

const minBox = document.createElement("div");
minBox.classList.add("slaiderBlock__minBox")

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

        if (slidesObjects.length > 0) {
            sliderBox.appendChild(slidesObjects[0].getBig());
        }

        if (slidesObjects.length > 1) {
            sliderBox.appendChild(minBox);
            minBox.appendChild(sliderBtnLeft);

            for (let index = 1; index < slidesObjects.length; index++) {
                minBox.appendChild(slidesObjects[index].getSmall());            
            }

            minBox.appendChild(sliderBtnRight);
        }
        
    });
});