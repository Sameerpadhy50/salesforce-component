import { LightningElement,api } from 'lwc';

export default class RelationChild extends LightningElement {

    @api name;

    @api childMethod(){
        console.log("child method called");
        alert("child method called");
    }

    handleChange(e){
        this.name = e.target.value;

    }

    handleClick(){

        const myEvent = new CustomEvent('myevent',{
            detail:this.name
        });

        dispatchEvent(myEvent);

    }

}