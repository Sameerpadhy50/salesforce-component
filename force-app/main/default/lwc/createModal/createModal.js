import { LightningElement,track, wire } from 'lwc';

import courseDetails from '@salesforce/apex/GetCourseDetails.getCourseDetails';

export default class CreateModal extends LightningElement {
    create_obj = {};
    isFormValid= true;
   

    @track modal_input_field = [
        {
            "label": "Name",
            type: "text",
            name: "Name",
            value: "",
            required: true,
            "isInput": true,
            isError:false,
            errorText:"Name field can not be empty"

        },
        {
            label: "Email",
            type: "email",
            name: "Email__c",
            value: "",
            required: true,
            "isInput": true,
            isError:false,
            errorText:"Enter a valid mail ID"
        },
        {
            label: "Phone",
            type: "phone",
            name: "Phone__c",
            value: "",
            required: true,
            "isInput": true,
            isError:false,
            errorText:"Enter a valid phone number"
        },
        {
            label: "Course",
            name: "Course__c",
            value: "",
            required: true,
            "isCombobox": true,
            isError:false,
            errorText:"Please select a course..."
        }

    ]

    @wire(courseDetails)
    getAllCoureseInfo({data,error}){
        try {
            if(data){
                console.log(data,"all the courese data =========>");
                let course_pickList =[];

                data.forEach(element => {
                    course_pickList.push({label:element.Name,value:element.Id});
                });

                this.modal_input_field = this.modal_input_field.map(field => {
                if (field.name === 'Course__c') {
                    return { ...field, options: course_pickList };
                }
                return field;
            });

            }
        } catch (error) {
            console.log('Hear is the',error);
            
        }
    }


    handleInputChange(event) {
        console.log(event);
        const { name, value } = event.target;
        this.create_obj[name] = value;
        
        this.modal_input_field = this.modal_input_field.map(field => {
        if (field.name === name) {
            field.isError = false;
        }
        return field;
    });

    }

    handleSave() {
        console.log("the crete obj", this.create_obj);

       this.isFormValid = true;

       this.modal_input_field = this.modal_input_field.map((field)=>{

         let value = this.create_obj;
          field.isError = false;

           if (field.type === 'email' && value) {
               const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
               if (!emailRegex.test(value.Email__c)) {
                   field.isError = true;
                   isFormValid = false;
               }
           }

        
         if (field.type === 'phone' && value) {
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(value.Phone__c)) {
                field.isError = true;
                isFormValid = false;
            }
        }

        if (field.type === 'text' && value) {
            if (value.Name == '') {
                field.isError = true;
                isFormValid = false;
            }
        }

        if (field.type === 'text' && value) {
            if (value.Course__c == '') {
                field.isError = true;
                isFormValid = false;
            }
        }
       
        return field;

       })
        


           this.dispatchEvent(
               new CustomEvent("save", {
                   detail: this.create_obj
               })
           )
       
    }
    closeModal() {
        this.dispatchEvent(
            new CustomEvent("closemodal")
        )
    }
}