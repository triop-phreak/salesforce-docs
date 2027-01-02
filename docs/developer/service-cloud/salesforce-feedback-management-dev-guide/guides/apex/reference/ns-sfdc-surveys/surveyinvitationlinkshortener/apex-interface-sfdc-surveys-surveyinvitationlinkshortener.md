---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 162c53edd2a212abe73386e4b14ad09c827f62503088f5ee1c4c6d6e84f5966b
title: SurveyInvitationLinkShortener Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/apex/reference/ns-sfdc-surveys/surveyinvitationlinkshortener/apex-interface-sfdc-surveys-surveyinvitationlinkshortener.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-interface-sfdc-surveys-surveyinvitationlinkshortener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42457ea96413af1eebf55bdbac2f207e2955e1c787b83120684d9306efbaac06
products:
  - Feedback Management
---

# SurveyInvitationLinkShortener Interface

Use this interface to provide a class factory that Salesforce can call to create instances of your custom `SurveyInvitationLinkShortener`.

## Namespace

[sfdc_surveys](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/apex-namespace-sfdc-surveys.md)

## Usage

Implement an instance of the `SurveyInvitationLinkShortener` interface to shorten the survey invitation that can be distributed as short URLs over customer engaged channels, such as SMS, WhatsApp, or Facebook Messenger.

## Special access rules

To implement this interface, you must have the Salesforce Feedback Management license enabled in your Salesforce organization.

-   **[SurveyInvitationLinkShortener Methods](#surveyinvitationlinkshortener-methods)**  

-   **[SurveyInvitationLinkShortener Example Implementation](#surveyinvitationlinkshortener-example-implementation)**  


## SurveyInvitationLinkShortener Methods

The following are methods for `SurveyInvitationLinkShortener`.

-   **[getShortenedURL(var1)](#getshortenedurlvar1)**  


    Returns a shortened URL for a given survey invitation.


### `getShortenedURL(var1)`

Returns a shortened URL for a given survey invitation.

#### Signature

`public String getShortenedURL(String var1)`



#### Parameters

-   **_var1_**:

    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## SurveyInvitationLinkShortener Example Implementation

This is an example implementation of the `sfdc_surveys.SurveyInvitationLinkShortener` interface.

This sample code uses Named Credentials for authentication. For more information on Named Credentials, see [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm).


```apex 

public with sharing class SurveyInvitationLinkShortenerImpl implements sfdc_surveys.SurveyInvitationLinkShortener {
   public String getShortenedURL(String invitationURL) {
      return shortenUrlUsingBitlyService(invitationURL);
   }
   public String shortenUrlUsingBitlyService(String invitationURL) {
      HttpRequest request = new HttpRequest();
      request.setEndpoint('callout:bitly/v4/shorten');
      request.setMethod('POST');
      request.setHeader('Authorization', 'Bearer {!$Credential.Password}');
      request.setHeader('Accept', 'application/json');
      request.setHeader('Content-Type', 'application/json');
      request.setBody(JSON.serialize(new Map<String, Object>{
      'group_guid' => '{!$Credential.UserName}',
      'long_url' => invitationURL
      }));
      
      Http http = new Http();
      HttpResponse res = http.send(request);
      
      Object result = JSON.deserializeUntyped(res.getBody());
      if (result instanceof Map<String, Object>) {
         Map<String, Object> resultMap = (Map<String, Object>) result;
         Object shortenedLinkVal = resultMap.get('link');
         if(shortenedLinkVal != null && shortenedLinkVal instanceof String) {
            return (String) shortenedLinkVal;
         }
      }
      return invitationURL;
   }
}
```

