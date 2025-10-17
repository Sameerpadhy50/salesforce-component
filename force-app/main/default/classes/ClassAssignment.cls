public with sharing class ClassAssignment {
    
   
     @AuraEnabled
    public static Id createStudent(Student__c student) {
        id studenrId;
        try {
        system.debug('student received data'+student);
        insert student;
        studenrId=student.Id;
            
        } catch (Exception error) {
            system.debug('error block'+error);
        }
         return studenrId;
    }
}