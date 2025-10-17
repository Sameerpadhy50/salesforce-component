import { LightningElement, track } from 'lwc';
import getGPTResponse from '@salesforce/apex/OpenAIService.getGPTResponse';

export default class ChatGPTLwc extends LightningElement {
    @track userInput = '';
    @track gptResponse = '';

    handleInputChange(event) {
        this.userInput = event.target.value;
    }

    handleSend() {
        if(this.userInput.trim() === '') return;
        
        getGPTResponse({ userPrompt: this.userInput })
            .then(result => {
                this.gptResponse = result;
            })
            .catch(error => {
                this.gptResponse = 'Error: ' + JSON.stringify(error);
            });
    }
}
