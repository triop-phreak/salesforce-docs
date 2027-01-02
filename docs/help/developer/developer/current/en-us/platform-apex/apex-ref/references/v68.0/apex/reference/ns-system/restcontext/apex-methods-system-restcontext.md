---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2f0604aa1ecb69542b1c1cc4a7de73e85616ec202a54cab78252aed0e76a287
title: RestContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/restcontext/apex-methods-system-restcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-restcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3382a0213e1822ce8b01c7caf793d3eb8b227dd5dd178af7a262926f3f50d0e3
products:
  - Salesforce Platform
---

# RestContext Class

Contains the `RestRequest` and `RestResponse` objects.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the `System.RestContext` class to access the `RestRequest` and `RestResponse` objects in your Apex REST methods.

## Sample

The following example shows how to use `RestContext` to access the `RestRequest` and `RestResponse` objects in an Apex REST method.


```apex
@RestResource(urlMapping='/MyRestContextExample/*')
global with sharing class MyRestContextExample {

    @HttpGet
    global static Account doGet() {
        RestRequest req = RestContext.request;
        RestResponse res = RestContext.response;
        String accountId = req.requestURI.substring(req.requestURI.lastIndexOf('/')+1);
        Account result = [SELECT Id, Name, Phone, Website FROM Account WHERE Id = :accountId WITH USER_MODE];
        return result;
    }
  
}
```

## RestContext Properties

The following are properties for `RestContext`.

-   **[request](#request)**  


    Returns the `RestRequest` for your Apex REST method.

-   **[response](#response)**  


    Returns the `RestResponse` for your Apex REST method.


### request

Returns the `RestRequest` for your Apex REST method.

#### Signature

`public RestRequest request {get; set;}`



#### Property Value

Type: [System.RestRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/restrequest/apex-methods-system-restrequest.md#restrequest-class)

### response

Returns the `RestResponse` for your Apex REST method.

#### Signature

`public RestResponse response {get; set;}`



#### Property Value

Type: [System.RestResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/restresponse/apex-methods-system-restresponse.md#restresponse-class)

