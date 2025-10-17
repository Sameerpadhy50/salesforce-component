
import { LightningElement, track } from 'lwc';
import getAccountInfo from '@salesforce/apex/GetAccountDetails.getAccountInfo';
import createAccount from '@salesforce/apex/GetAccountDetails.createAccount';
import updateAccount from '@salesforce/apex/GetAccountDetails.updateAccount';
import deleteAccount from '@salesforce/apex/GetAccountDetails.deleteAccount';
import DESCRIPTION from '@salesforce/label/c.Test_Description';


export default class RelationParent extends LightningElement {
    displayData;
    @track accountName;
    @track updateId;
    @track deleteId;
      label = {
        DESCRIPTION
    }

    parentFunction(event) {
        this.displayData = event.detail;
        console.log(event.detail, "child Data");
    }

    handleChild() {
        this.template.querySelector('c-relation-child').childMethod();
    }

    handleAccountData() {
        getAccountInfo({ accountId: '001gL00000NXoNSQA1' })
            .then(data => {
                console.log(JSON.stringify(data));
                alert('Account Fetched: ' + JSON.stringify(data));
            })
            .catch(error => {
                console.log(error);
            });
    }

    handleAccountCreate(event) {
        this.accountName = event.target.value;
    }

    handleCreteAccount() {
        createAccount({ name: this.accountName })
            .then(data => {
                console.log(JSON.stringify(data));
                alert(" Account Created Successfully");
            })
            .catch(error => {
                console.log(error);
            });
    }

    handleUpdateChange(event) {
        this.updateId = event.target.value;
    }

    handleUpdateAccount() {
        updateAccount({ accountId: this.updateId, name: this.accountName })
            .then(() => {
                alert(" Account Updated Successfully");
            })
            .catch(error => {
                console.log(error);
            });
    }

    handleDeleteChange(event) {
        this.deleteId = event.target.value;
    }

    handleDeleteAccount() {
        deleteAccount({ accountId: this.deleteId })
            .then(() => {
                alert(" Account Deleted Successfully");
            })
            .catch(error => {
                console.log(error);
                alert(" Error Deleting Account");
            });
    }

}
