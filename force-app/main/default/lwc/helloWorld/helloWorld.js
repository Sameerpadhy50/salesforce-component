import { LightningElement,track,wire } from 'lwc';
import getAccount from '@salesforce/apex/GetAccountDetails.getAccountDetail';

export default class HelloWorld extends LightningElement {
    @track name;
    accountData;
    handleChange(e){
        this.name = e.target.value;
        console.log(this.name,'show the value');
    }
    @wire(getAccount)
    accountList({data,error}){
        this.accountData = data;
        console.log(data,"show data")
    }
}