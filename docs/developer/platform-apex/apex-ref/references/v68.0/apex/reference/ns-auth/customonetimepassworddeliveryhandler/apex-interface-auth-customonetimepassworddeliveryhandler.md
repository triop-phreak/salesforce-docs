---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cee9509f57d6a6cf000c1f262fbd4b50a9d04c02f809edca64b193b76d4fdb5
title: CustomOneTimePasswordDeliveryHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/customonetimepassworddeliveryhandler/apex-interface-auth-customonetimepassworddeliveryhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-auth-customonetimepassworddeliveryhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2934e29caf8c3a9dbc865e73a4f985e4500e5ced2d177bd165c5c605befe9fcd
products:
  - Salesforce Platform
---

# CustomOneTimePasswordDeliveryHandler Interface

To use a custom SMS provider to send one-time passwords (OTPs) for Experience Cloud identity verification, create a class that implements the `Auth.CustomOneTimePasswordDeliveryHandler` interface.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

-   **[CustomOneTimePasswordDeliveryHandler Methods](#customonetimepassworddeliveryhandler-methods)**  

-   **[CustomOneTimePasswordDeliveryHandler Example Implementation](#customonetimepassworddeliveryhandler-example-implementation)**  


## CustomOneTimePasswordDeliveryHandler Methods

The following are methods for `CustomOneTimePasswordDeliveryHandler`.

-   **[sendOneTimePassword(userId, phoneNumber, oneTimePassword, networkId, defaultText, expId)](#sendonetimepassworduserid-phonenumber-onetimepassword-networkid-defaulttext-expid)**  


    Calls out to an external SMS messaging provider to send a Salesforce one-time password to an external user for identity verification. Returns an `Auth.CustomOneTimePasswordDeliveryResult` indicating whether the provider sent the message.


### `sendOneTimePassword(userId, phoneNumber, oneTimePassword, networkId, defaultText, expId)`

Calls out to an external SMS messaging provider to send a Salesforce one-time password to an external user for identity verification. Returns an `Auth.CustomOneTimePasswordDeliveryResult` indicating whether the provider sent the message.

#### Signature

`public Auth.CustomOneTimePasswordDeliveryResult sendOneTimePassword(Id userId, String phoneNumber, String oneTimePassword, String defaultText, Id networkId, String experienceId)`



#### Parameters

-   **_userId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    ID of the external user.

-   **_phoneNumber_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user’s phone number. The phone number isn't necessarily verified by Salesforce.

-   **_oneTimePassword_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The OTP that the user receives.

-   **_networkId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of the Experience Cloud site.

-   **_defaultText_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The content of the default SMS message that the user receives. You can create custom messages instead of sending the default. For example, write code to send custom messages based on the Experience Cloud site ID.

-   **_expId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A custom value that determines what the user experiences.


#### Return Value

Type: [Auth.CustomOneTimePasswordDeliveryResult](https://developer.salesforce.com/docs/platform/apex-ref/references/customonetimepassworddeliveryresult/apex-enum-auth-customonetimepassworddeliveryresult.md)

## CustomOneTimePasswordDeliveryHandler Example Implementation

This example implements the `Auth.CustomOneTimePasswordDeliveryHandler` interface. For a detailed explanation of this example, see [Example: Custom One-Time Password Delivery Handler](https://help.salesforce.com/s/articleView?id=xcloud.custom_otp_provider_example.htm&type=5) in Salesforce Help.


```apex
global class TelesignMessaging implements Auth.CustomOneTimePasswordDeliveryHandler{

  global Auth.CustomOneTimePasswordDeliveryResult sendOneTimePassword(Id userId, String phoneNumber, String oneTimePassword, 
  String defaultText, Id networkId, String experienceId){ 

    //Send the message from Telesign
    HttpRequest request = new HttpRequest();
    //The commented-out code on the next line isn't necessary if you use named credentials
    //request.setEndpoint('https://rest-ww.telesign.com/v1/messaging');
    request.setEndpoint('callout:Telesign_SMS_Named');
    request.setMethod('POST');
    String requestBody = 'is_primary=true&phone_number=' + phoneNumber + '&message='+'Custom OTP%20'+ oneTimePassword+'; 
'+defaultText+'&message_type=OTP';

    request.setHeader('accept', 'application/json');
    request.setHeader('content-type', 'application/x-www-form-urlencoded');
    //The commented-out code on the next line isn't necessary if you use named credentials
    //request.setHeader('authorization', 'Basic <Base64-encoded Telesign customer ID:API key>');
    request.setBody(requestBody);
  
    HttpResponse response = new Http().send(request);
    // Handle the response as needed
    return Auth.CustomOneTimePasswordDeliveryResult.SUCCESS;
  }
}
```

