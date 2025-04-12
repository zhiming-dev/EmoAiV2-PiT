class EmotionModelHandler {
    constructor() {
        this.AI_SERVICE_BASE_URL = "http://localhost:2333";
    }

    async processImage(formData){
        try{
            console.log(this.AI_SERVICE_BASE_URL + '/api/process_image');
            const response = await fetch(this.AI_SERVICE_BASE_URL + '/api/process_image', {
                method: 'POST',
                body: formData
            });
    
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`); // Handle HTTP errors
            }
    
            const responseData = await response.json();
    
            return responseData;
        } catch (error){
            console.error('Error processing the image:', error);
            throw error;
        }
    }
    
    // Method to extract and sort emotions from the response
    extractAndSortEmotionOutputs(output){
        let emotionResults = Object.keys(output).map(emotion => {
            // Convert to percentage
            const percentage = parseFloat((output[emotion] * 100).toFixed(2)); 
            return { 
                "emotion": emotion.charAt(0).toUpperCase() + emotion.slice(1), 
                "percentage": percentage 
            };
        });
        
        // Sort by percentage in descending order
        emotionResults.sort((a, b) => b.percentage - a.percentage);
        return emotionResults;
    }
}

export default EmotionModelHandler;