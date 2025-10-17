@RestResource(urlMapping='/api/Account/*')
global with sharing class IntegrationMethod {

@HttpGet
global static Account getAccount(){
    RestRequest req= RestContext.request;
    RestResponse res = RestContext.response;

    String AccNumber = req.requestURI.substring(req.requestURI.lastIndexOf('/')+1);
    Account  result = [SELECT Id, Name, Phone, Website FROM Account WHERE AccountNumber = :AccNumber];
    return result;
}

@HttpPost 
global static String deleteAccount(String name, String Phone, String AccountNumber){
    Account acc = new Account();
    acc.name = name;
    acc.Phone = Phone;
    acc.AccountNumber = AccountNumber;
    insert acc;  
    return acc.id;

}
   
}