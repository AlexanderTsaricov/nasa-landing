export default class Slide {
    

    constructor (srcSmall, srcBig, classNameSmall, classNameBig, alt) {
        this.srcSmall = srcSmall;
        this.srcBig = srcBig;
        this.classNameSmall = classNameSmall;
        this.classNameBig = classNameBig;
        this.alt = alt;
    }

    getTag() {
        return document.createElement("img");
    }

    getSmall() {
        const tag = this.getTag();
        tag.classList.add(this.classNameSmall);
        tag.src = this.srcSmall;
        tag.alt = this.alt;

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