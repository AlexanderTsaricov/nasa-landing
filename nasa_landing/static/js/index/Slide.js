export default class Slide {
    

    constructor (srcSmall, srcBig, classNameSmall, classNameBig, classSelected, alt) {
        this.srcSmall = srcSmall;
        this.srcBig = srcBig;
        this.classNameSmall = classNameSmall;
        this.classNameBig = classNameBig;
        this.classSelected = classSelected;
        this.alt = alt;
        this.selected = false;
    }

    getTag() {
        return document.createElement("img");
    }

    getSmall() {
        const tag = this.getTag();
        tag.classList.add(this.classNameSmall);
        tag.src = this.srcSmall;
        tag.alt = this.alt;
        if (this.selected) {
            tag.classList.add(this.classSelected);
        }

        return tag;
    }


    getBig() {
        const tag = this.getTag();
        tag.classList.add(this.classNameBig);
        tag.src = this.srcBig;
        tag.alt = this.alt;

        return tag;
    }
}