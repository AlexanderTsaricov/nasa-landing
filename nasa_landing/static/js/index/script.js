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

function selectImage(imageNum, box, slidesObjects) {
    const sliderBtnLeft = document.createElement("img");
    sliderBtnLeft.src = "/static/images/move-left.svg";
    sliderBtnLeft.classList.add("slaiderBlock__btnLeft");
    sliderBtnLeft.addEventListener("click", function () {
        slidesObjects[imageNum.value].selected = false;
        collbackSelectBtn(imageNum, true, slidesObjects.length);
        selectImage(imageNum, box, slidesObjects);
    });

    const sliderBtnRight = document.createElement("img");
    sliderBtnRight.src = "/static/images/move-right.svg";
    sliderBtnRight.classList.add("slaiderBlock__btnRight");
    sliderBtnRight.addEventListener("click", function () {
        slidesObjects[imageNum.value].selected = false;
        collbackSelectBtn(imageNum, false, slidesObjects.length);
        selectImage(imageNum, box, slidesObjects);
    });

    const minBox = document.createElement("div");
    minBox.classList.add("slaiderBlock__minBox");

    if (box && box.children.length >= 3) {
        const second = box.children[1];
        const third = box.children[2];

        second.remove();
        third.remove();

        second.remove = null;
        third.remove = null;
    }

    if (slidesObjects.length > 0) {
        slidesObjects[imageNum.value].selected = true;
        box.appendChild(slidesObjects[imageNum.value].getBig());
    }

    if (slidesObjects.length > 1) {
        box.appendChild(minBox);
        minBox.appendChild(sliderBtnLeft);

        for (let index = 0; index < slidesObjects.length; index++) {
            minBox.appendChild(slidesObjects[index].getSmall());
        }

        minBox.appendChild(sliderBtnRight);
    }
}

function collbackSelectBtn(selectImageObj, back, countImages) {
    if (back) {
        if (selectImageObj.value == 0) {
            selectImageObj.value = countImages - 1;
        } else {
            selectImageObj.value = selectImageObj.value - 1;
        }
    } else {
        if (selectImageObj.value == countImages - 1) {
            selectImageObj.value = 0;
        } else {
            selectImageObj.value = selectImageObj.value + 1;
        }
    }
}

let slides = [];
const selectImageNum = {
    value: 0
};

document.addEventListener("DOMContentLoaded", function () {
    const sliderBox = document.querySelector(".slaiderBlock").querySelector(".wrapper");
    const slidesObjects = [];
    loadSlides().then((slides) => {
        slides = slides.slides;
        slides.sort((a, b) => a.order - b.order);

        const header = document.querySelector(".slaiderBlock__header");
        if (slides.length > 0) {
            header.classList.remove("slaiderBlock__header_invisible");
        } else {
            header.classList.add("slaiderBlock__header_invisible");
        }

        slides.forEach(slide => {
            slidesObjects.push(new Slide(slide.thumbnail_url, slide.image_url, "slaiderBlock__image", "slaiderBlock__selectedImage", "slaiderBlock__selectedImage_small", "slide"));
        });

        selectImage(selectImageNum, sliderBox, slidesObjects);
    });

    sliderBox.addEventListener("click", function (event) {
        const bigPic = document.querySelector(".slaiderBlock__selectedImage");
        if (!bigPic) return;

        if (event.target.closest(".slaiderBlock__selectedImage")) {
            event.preventDefault();
            if (typeof FsLightbox === 'undefined') {
                console.error('FsLightbox не найден. Проверь подключение <script src="{% static "js/fslightbox.js" %}"> в HTML');
                return;
            }
            const sources = slidesObjects.map(slide => slide.srcBig);
            const lightbox = new FsLightbox();
            lightbox.props.sources = sources;
            lightbox.props.sourceIndex = selectImageNum.value;
            lightbox.open();
            console.log('Пытаемся открыть галерею на индексе:', selectImageNum.value);
        }
    });


});