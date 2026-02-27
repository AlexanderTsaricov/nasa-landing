import Slide from "./Slide.js";

let maxImages = {
    value: 5
};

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
let firstSmall = 0;
function selectImage(imageNum, box, slidesObjects, maxImages) {

    const sliderBtnLeft = document.createElement("img");
    sliderBtnLeft.src = "/static/images/move-left.svg";
    sliderBtnLeft.classList.add("slaiderBlock__btnLeft");
    sliderBtnLeft.addEventListener("click", function () {
        slidesObjects[imageNum.value].selected = false;

        if (imageNum.value <= firstSmall) {
            firstSmall = Math.max(0, firstSmall - 1);
        }

        if (imageNum.value == 0) {
            firstSmall = slidesObjects.length - maxImages.value;
        }

        collbackSelectBtn(imageNum, true, slidesObjects.length);
        selectImage(imageNum, box, slidesObjects, maxImages);
    });

    const sliderBtnRight = document.createElement("img");
    sliderBtnRight.src = "/static/images/move-right.svg";
    sliderBtnRight.classList.add("slaiderBlock__btnRight");
    sliderBtnRight.addEventListener("click", function () {
        slidesObjects[imageNum.value].selected = false;

        const visible = Math.min(maxImages.value, slidesObjects.length);
        if (imageNum.value >= firstSmall + visible - 1) {
            firstSmall = Math.min(slidesObjects.length - visible, firstSmall + 1);
        }

        if (imageNum.value == slidesObjects.length - 1) {
            firstSmall = 0;
        }

        collbackSelectBtn(imageNum, false, slidesObjects.length);
        selectImage(imageNum, box, slidesObjects, maxImages);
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

        for (let index = firstSmall; index < firstSmall + maxImages.value && index < slidesObjects.length; index++) {
            minBox.appendChild(slidesObjects[index].getSmall());
        }

        minBox.appendChild(sliderBtnRight);
    }

    const allBtns = document.querySelectorAll(".slaiderBlock__image");

    allBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
            slidesObjects[imageNum.value].selected = false;
            imageNum.value = parseInt(btn.id) - 1;
            selectImage(imageNum, box, slidesObjects, maxImages);
        });
    });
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



function updateImages() {
    const width = window.innerWidth;
    if (width < 765) {
        maxImages.value = 1000;
    }
    else if (width < 988) {
        maxImages.value = 3;
    }
    else if (width < 1150) {
        maxImages.value = 4;
    } else {
        maxImages.value = 5;
    }
}

updateImages();
window.addEventListener('resize', updateImages);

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
            slidesObjects.push(new Slide(slide.thumbnail_url, slide.image_url, "slaiderBlock__image", "slaiderBlock__selectedImage", "slaiderBlock__selectedImage_small", "slide", slide.order));
        });

        selectImage(selectImageNum, sliderBox, slidesObjects, maxImages);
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

    const closeSmallMenuBtn = document.querySelector(".menuBtn_small");
    const openSmallMenuBtn = document.querySelector(".smallMenu__img");
    const menu = document.querySelector(".menu");

    closeSmallMenuBtn.addEventListener("click", () => {
        menu.classList.remove("menu_active");
    });

    openSmallMenuBtn.addEventListener("click", () => {
        menu.classList.add("menu_active");
    });
});