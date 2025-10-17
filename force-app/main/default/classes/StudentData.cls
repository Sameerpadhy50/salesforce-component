public with sharing class StudentData {
    
    @AuraEnabled(cacheable=true)
   public static List<Assign_student__c> getStudentData(){
    List<Assign_student__c> studentData = [SELECT Id,Name,Status__c,Phone__c,Email__c,Course__r.Name FROM Assign_student__c];
    return studentData;
   }
   
   @AuraEnabled
    public static Id createStudent(Assign_student__c student) {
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

   @AuraEnabled
    public static String deleteStudent(Id studentId) {
        try {
            // Query the student record safely
            Assign_student__c student = [
                SELECT Id 
                FROM Assign_student__c 
                WHERE Id = :studentId
                LIMIT 1
            ];
            
            // Delete the student record
            delete student;
            
            return 'Student deleted successfully';
        } catch (Exception error) {
            System.debug('Delete error: ' + error.getMessage());
            return 'Error deleting student: ' + error.getMessage();
        }
    }


    @AuraEnabled
    public static String updateStudent(Assign_student__c student) {
        try {
            system.debug('show studetnt data'+student);
            update student;

            return 'Student updated successfully';
        } catch (Exception e) {
            System.debug('Error updating student: ' + e.getMessage());
            return 'Error updating student: ' + e.getMessage();
        }
    }

}