import { LightningElement } from 'lwc';
import createStudent from '@salesforce/apex/ClassAssignment.createStudent';
import Error from '@salesforce/label/c.Name_is_required';


export default class ClassAssignment extends LightningElement {
     studentObj ={};
     isError = false;
     errorField = Error;

     handleChange(e){
        let {name,value}= e.target;
        this.studentObj[name]= value;
        this.isError= false;

     }
     handleSubmit(){
        console.log('show student obj',this.studentObj);
         if (!this.studentObj.Name) {
        this.isError = true;
        return;
        }

       createStudent({ student: this.studentObj }).then(res => {
        console.log('show student res',res);
    }).catch(error => {
            console.log("show error",error);
    });

     }

}