import { api, LightningElement } from 'lwc';

export default class UpdateModal extends LightningElement {
    @api updatedata;

    closeModal(){
        this.dispatchEvent(new CustomEvent("closeupdatemodal"));
    }

    handleInputChange(event){
        const {name,value} = event.target;
        this.updatedata = {...this.updatedata,[name]:value}
    }

    handleSave(){
        console.log('data comming hear');
        const custom_event = new CustomEvent("save",{
            detail:this.updatedata})
        
            this.dispatchEvent(custom_event)
    }


}