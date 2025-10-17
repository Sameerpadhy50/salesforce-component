public with sharing class OpenAIService {
    @AuraEnabled(cacheable=false)
    public static String getGPTResponse(String userPrompt) {
        String endpoint = 'https://api.openai.com/v1/chat/completions';
        
        HttpRequest req = new HttpRequest();
        req.setEndpoint(endpoint);
        req.setMethod('POST');
        req.setHeader('Content-Type', 'application/json');
        req.setHeader('Authorization', 'Bearer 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'); // Replace with your API key
        system.debug('show the req'+req);
        // string userinput= '"role": "user", "content": "Hello, can you write a motivational quote about Salesforce?" }';
        String body = JSON.serialize(new Map<String, Object>{
            'model' => 'gpt-4', 
            'message' => [
    { "role": "user", "content": "Hello, can you write a motivational quote about Salesforce?" }
  ] ,
            'max_tokens' => 150
        });
        req.setBody(body);

        Http http = new Http();
        system.debug('show the the request before sending'+req);
        HttpResponse res = http.send(req);

        system.debug('show the response'+res);

        if(res.getStatusCode() == 200) {
            Map<String, Object> responseMap = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseMap.get('choices');
            system.debug('show the choices'+choices);
            if(!choices.isEmpty()) {

             system.debug('show the choices'+choices);

                return (String) choices[0].get('text');
            }
        }
        return 'Error getting response from GPT';
    }
}
