public with sharing class GetAccountDetails {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountDetail() {
        List<Account> accList = [SELECT Id, Name, Type FROM Account LIMIT 10];
        return accList;
    }
    @AuraEnabled
   
   public static List<Account> getAccountInfo(Id accountId){
    List<Account> acc = [SELECT Id, Name, Type FROM Account WHERE Id = :accountId];
    return acc;
}
@AuraEnabled

 public static Account createAccount(String name){
   
    Account acc1 = new Account(Name = name);
    
    insert acc1;
    return acc1;
 }

 @AuraEnabled

public static  void updateAccount(String accountId, String name){
    Account acc = [SELECT Id, Name, Type FROM Account WHERE Id = :accountId];
system.debug('acc==========='+acc);
    acc.name = name;
    update acc;
   // return acc;

}

@AuraEnabled
public static void deleteAccount(Id accountId) {
   
        Account acc = [SELECT Id FROM Account WHERE Id = :accountId LIMIT 1];
        delete acc;
        
}



}
