import { LightningElement, wire } from 'lwc';
import getStudentData from '@salesforce/apex/StudentData.getStudentData';
import createStudentData from '@salesforce/apex/StudentData.createStudent';
import deleteStudentData from '@salesforce/apex/StudentData.deleteStudent';
import updateStudentData from '@salesforce/apex/StudentData.updateStudent';

import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';


export default class GetStudentData extends NavigationMixin(LightningElement) {

    records = [];
    columns = [];
    isModalOpen = false;
    wiredResult;
    isUpdateModal = false;
    updateSingleValue;
    wiredStudentResult

    @wire(getStudentData)
    allStudentData(result) {
        this.wiredResult = result;
        const { data, error } = result;

        if (data) {
            console.log('all data=========>', data)
            this.records = data;
            this.records = data.map(row => ({
                ...row,
                CourseName: row.Course__r ? row.Course__r.Name : ''
            }));
            console.log("appended data", this.records);

            this.columns = [
                { label: 'Name', fieldName: 'Name' },
                { label: 'Email', fieldName: 'Email__c' },
                { label: 'Phone', fieldName: 'Phone__c' },
                { label: 'Course', fieldName: 'CourseName' },


            ];


            this.columns = [...this.columns, {
                type: 'button',
                label: 'Update',
                typeAttributes: {
                    label: 'Update',
                    name: 'update',
                    title: 'Update',
                    variant: 'brand',
                    iconName: 'utility:edit'
                }
            }, {
                type: 'button',
                label: 'Delete',
                typeAttributes: {
                    label: 'Delete',
                    name: 'delete',
                    title: 'Delete',
                    variant: 'destructive',
                    iconName: 'utility:delete'
                },

            },
            {
                type: 'button',
                label: 'View',
                typeAttributes: {
                    label: 'View',
                    name: 'view',
                    title: 'View Student',
                    variant: 'neutral',
                    iconName: 'utility:preview'
                }
            }]
        }


    }


    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;
        console.log('actionName: ', actionName);
        console.log('row: ', row);
        console.log("event", event)



        if (actionName === 'view') {
            this.navigateToRecord(row.Id);
        }


        if (actionName === 'update') {
            this.handleUpdate(row);
        }
        else if (actionName === 'delete') {
            this.handleDelete(row.Id);
        }

    }

    navigateToRecord(recordId) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: recordId,
                objectApiName: 'Assign_student__c',
                actionName: 'view'
            }
        });


    }

    openModal() {
        this.isModalOpen = true;

    }

    closeModal() {
        this.isModalOpen = false;

    }

    handleSave(event) {
        console.log("show the the child params", event.detail);

        createStudentData({ student: event.detail }).then((res) => {
            console.log(res);
            refreshApex(this.wiredResult);
            this.closeModal();
        }).catch(error => { console.log(error) });

    }

    handleDelete(studentId) {
    console.log('delete called', studentId);

    if (confirm('Are you sure you want to delete this student?')) {
        deleteStudentData({ studentId })
            .then(result => {
                console.log('Delete result:', result);

                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: result,
                        variant: 'success'
                    })
                );

                return refreshApex(this.wiredResult);
            })
            .catch(error => {
                console.error('Error deleting student:', error);
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: error.body ? error.body.message : error.message,
                        variant: 'error'
                    })
                );
            });
    } else {
        console.log('Delete cancelled by user');
    }
}

    closeUpdateModal() {
        this.isUpdateModal = false;
    }

    handleUpdate(row) {
        console.log("the row", row);
        this.updateSingleValue = row;
        this.isUpdateModal = true;
    }


    handleUpdateSave(event) {
        const student = event.detail;
        console.log('show updated student', student);
        updateStudentData({ student: student }).then(res => {
            console.log("show response", res);
            refreshApex(this.wiredResult);
            this.isUpdateModal = false;
        }).catch(error => {
            console.log(error)
        });


    }




}