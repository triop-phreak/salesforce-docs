---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4eeca89a6ff6fc3ba17f4f9e2c459f89318bc602ba1109bfa872d1a55dd5cfae
title: YourHttpService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-yourhttpservice-sample.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-yourhttpservice-sample.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2558615fa318ec1d03aa55839ca9210c48fcc4f6720f3b6e77b7ed8bce96a09
products:
  - Salesforce Billing
---

# YourHttpService

YourHttpService is an example of common HTTP utilities that might be required while building a partner package. All user gateway API classes will be different based on your needs. However, we've provided a template that you can use to help create your own.

|Required Editions|
|-----------------|
|Available in: All Salesforce Billing Editions|


```nolang
public with sharing class YourHttpService {
    // ============================================================================
    // CONSTANT 
    // ============================================================================
    
    // ============================================================================
    // STATIC VARIABLES
    // ============================================================================
    
    private static YourHttpService httpServiceInstance;
    
    // ============================================================================
    // VARIABLES
    // ============================================================================
    
    private HttpResponse httpResponse;
    private Map<String,String> mapOfHeaderParameter = new Map<String,String>();
    private enum Method {GET, POST}

    /**
    * @name getInstance
    * @description get an Instance of Service class
    * @params NA
    * @return Http Service Class Instance
    * @remark 
    * @change
    */ 
    public static YourHttpService getInstance() 
    {
        if (NULL == httpServiceInstance) 
        {
            httpServiceInstance =  new YourHttpService();  
        }
        return httpServiceInstance;
    }
    
    /**
    * @name get
    * @description Get Method to get a HTTP request
    * @param endPoint
    * @return 
    * @remark 
    * @change
    */    
    public void get(String endPoint) 
    {
        send(newRequest(Method.GET, endPoint));
    }
    
    /**
    * @name post
    * @description Post Method to Post a HTTP request
    * @param endPoint and requestBody
    * @return 
    * @exception
    * @remark 
    * @change
    */ 
    public void post(String endPoint, String requestBody)
    {
        send(newRequest(Method.POST, endPoint, requestBody));
    }
    
    /**
    * @name addHeader
    * @description addHeader Methods to add all the defualt Header's required fo rthe request
    * @param name and value
    * @return 
    * @exception
    * @remark 
    * @change
    */
    public void addHeader(String name, String value)
    {
        mapOfHeaderParameter.put(name, value);
    }
    
    /**
    * @name setHeader
    * @description setHeader Methods to set setHeader for the request
    * @param request
    * @return 
    */
    private void setHeader(HttpRequest request) 
    {
        for(String headerValue : mapOfHeaderParameter.keySet())
        {
            request.setHeader(headerValue, mapOfHeaderParameter.get(headerValue));
        }
    }
    
    /**
    * @name setAuthorizationHeader
    * @description setAuthorizationHeader Methods to set Authorization Header for the request
    * @param userName and password
    * @return 
    */
    public void setAuthorizationHeader(String userName,String password) 
    {
        if(String.isNotBlank(userName) && String.isNotBlank(password))
        {
            Blob headerValue = blob.valueOf(userName + ':' + password);
            String authorizationHeader = 'Basic ' + EncodingUtil.base64Encode(headerValue);
            addHeader('Authorization', authorizationHeader);
        }
    }
    
    /**
    * @name setTokenisationHeader
    * @description setTokenisationHeader Methods to set Tokenisation Header for the request
    * @param userName and password
    * @return 
    */
    public void setTokenisationHeader(String userName,String password) 
    {
        if(String.isNotBlank(userName) && String.isNotBlank(password))
        {
            Blob headerValue = blob.valueOf(userName + ':' + password);
            String tokenisationHeader = 'Basic ' + EncodingUtil.base64Encode(headerValue);
            addHeader('Tokenisation', tokenisationHeader);
        }
    }
    
    /**
    * @name newRequest
    * @description newRequest Methods to make a new request
    * @param method and endPoint
    * @return newRequest
    * @exception
    */
    private HttpRequest newRequest(Method method, String endPoint)
    {
        return newRequest(method, endPoint, NULL);
    }
    
    /**
    * @name newRequest
    * @description newRequest Methods to make a new request
    * @param method, endPoint and requestBody
    * @return request
    * @exception
    */
    private HttpRequest newRequest(Method method, String endPoint, String requestBody) 
    {
        HttpRequest request = new HttpRequest();
        request.setMethod(Method.name());
        setHeader(request);
        request.setEndpoint(endPoint);
        if (String.isNotBlank(requestBody)) 
        {
            request.setBody(requestBody);
        }   
        request.setTimeout(120000);
        return request;
    }
    
    /**
    * @name send
    * @description send Methods to send a request
    * @param request
    * @return 
    * @exception Throws Exception
    */
    private void send(HttpRequest request) 
    {
        try 
        {
            httpResponse = new Http().send(request);
        }
        catch(Exception e) 
        {
          throw e;    
        }
    }
    
    /**
    * @name getResponse
    * @description getResponse Method to get the Response
    * @param NA
    * @return httpResponse
    * @exception
    */
    public HttpResponse getResponse()
    {
        return httpResponse;
    }
    
    /**
    * @name getResponseToString
    * @description getResponse Method to get the Response
    * @param NA
    * @return getResponse
    * @exception
    */
    public String getResponseToString()
    {
        return getResponse().toString();
    }
    
}
```

