class CarouselNavHelper {
    constructor() {
        this.AI_SERVICE_BASE_URL = "http://localhost:2333";
    }

    allowNextButton (index, content, extraTerms=true, qualtrixCompleted=true, sessionThreeSubmitted=true, sessionFourSubmitted=true) {
        if (content) {
            const isScrollable = content.scrollHeight > content.clientHeight;
            const isBottomReached = content.scrollTop + content.clientHeight >= content.scrollHeight - 10;
    
            // console.log(`index: ${index}, extraTerms: ${extraTerms}, qualtrixCompleted: ${qualtrixCompleted}, sessionThreeSubmitted: ${sessionThreeSubmitted}, sessionThreeSubmitted: ${sessionThreeSubmitted}`);

            if(index === 1){
                return ((!isScrollable || isBottomReached) && qualtrixCompleted)
                && ((!isScrollable || isBottomReached) && sessionThreeSubmitted);
            } else if(index === 2){
                return ((!isScrollable || isBottomReached) && sessionFourSubmitted);
            } else if(index === 3){
                return ((!isScrollable || isBottomReached) && extraTerms);
            } else {
                return !isScrollable || isBottomReached;
            }

        }
        return false;
    };
}

export default CarouselNavHelper;