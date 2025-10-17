public with sharing class GetCourseDetails {

    @AuraEnabled(cacheable=true)
    public static List<Course__c> getCourseDetails(){
        
        try{
            List<Course__c> allCourse = [SELECT Name,IsActive__c,Mode__c,Seat_Available__c FROM Course__c WHERE IsActive__c=true];
            return allCourse;
        } catch (Exception error){
            system.debug(error);
            return new List<Course__c>();
        }
        
    }
    
}