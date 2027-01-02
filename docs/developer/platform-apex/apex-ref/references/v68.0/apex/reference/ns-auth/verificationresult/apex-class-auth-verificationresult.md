---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f3584377541d62565612e731a04cd780f47e8fa545b30adcbc7c54a7eed6a1b
title: VerificationResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/verificationresult/apex-class-auth-verificationresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-verificationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61c0fc6b68d3782114b284496969300cf4a0bab7131cdadac8f253bd007617e8
products:
  - Salesforce Platform
---

# VerificationResult Class

Contains the result of a verification challenge that you invoke when you create your own Verify page. The challenge can be initiated by either the [`System.UserManagement.verifyPasswordlessLogin`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/usermanagement/apex-class-system-usermanagement.md#verifypasswordlessloginuserid-method-identifier-code-starturl) or [`System.UserManagement.verifySelfRegistration`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/usermanagement/apex-class-system-usermanagement.md#verifyselfregistrationmethod-identifier-code-starturl) method.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

When users sign up for or log in to your Experience Cloud site with an email address or phone number, Salesforce sends them a verification code. At the same time, Salesforce generates the Verify page for users to enter the code to verify their identity. You can replace the Salesforce-generated Verify page with one that you create with Visualforce. Then invoke the verification challenge and, if the verification code is entered correctly, log in the user. For sign-up, you use the [`System.UserManagement.verifySelfRegistration`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/usermanagement/apex-class-system-usermanagement.md#verifyselfregistrationmethod-identifier-code-starturl) method. For passwordless login, you use the [System.UserManagement.verifyPasswordlessLogin](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/usermanagement/apex-class-system-usermanagement.md#verifypasswordlessloginuserid-method-identifier-code-starturl) method. The methods return the verification result, which contains the message displayed as a result of the challenge. This message also indicates whether the challenge is successful and where to direct the user when the verification code is entered correctly.

## Example

This code contains the result of a verification challenge that registers a new user.


```apex
String id = System.UserManagement.initSelfRegistration​
          (Auth.VerificationMethod.SMS, user);
        Auth.VerificationResult res = System.UserManagement.verifySelfRegistration​
          (Auth.VerificationMethod.SMS, id, ‘123456’, null);
        if(res.success == true){
     //redirect
}
```

-   **[VerificationResult Constructor](#verificationresult-constructor)**  

-   **[VerificationResult Properties](#verificationresult-properties)**  

-   **[VerificationResult Method](#verificationresult-method)**  


## VerificationResult Constructor

`VerificationResult` has the following constructor.

-   **[VerificationResult(redirect, success, message)](#verificationresultredirect-success-message)**  


    Creates an instance of the `VerificationResult` class that contains the verification result from `System.UserManagement.verifySelfRegistration`.


### VerificationResult(redirect, success, message)

Creates an instance of the `VerificationResult` class that contains the verification result from `System.UserManagement.verifySelfRegistration`.

#### Signature

`public VerificationResult(System.PageReference redirect, Boolean success, String message)`



#### Parameters

-   **_redirect_**:

    Type: System.PageReference[System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md) Where user is directed upon successful verification.

-   **_success_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether verification succeeded.

-   **_message_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Message that displays as a result of a verification challenge.


## VerificationResult Properties

The following are properties for `VerificationResult`.

-   **[message](#message)**  


    Message that displays as a result of a verification challenge. `Token is valid` if the identity verification is successful. Other values are `FAILURE`, `PENDING`, `RATE_LIMITED`, or `FAILURE_REPORT`.

-   **[redirect](#redirect)**  


    Where the user is directed after entering the verification code successfully, for example, the Experience Cloud site’s home page or location specified by the start URL.

-   **[success](#success)**  


    The verification challenge is successful.


### message

Message that displays as a result of a verification challenge. `Token is valid` if the identity verification is successful. Other values are `FAILURE`, `PENDING`, `RATE_LIMITED`, or `FAILURE_REPORT`.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### redirect

Where the user is directed after entering the verification code successfully, for example, the Experience Cloud site’s home page or location specified by the start URL.

#### Signature

`public System.PageReference redirect {get; set;}`



#### Property Value

Type: System.PageReference[System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)

### success

The verification challenge is successful.

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## VerificationResult Method

`VerificationResult` has the following method.

-   **[clone()](#clone)**  


    Duplicates the Auth.VerificationResult object.


### clone()

Duplicates the Auth.VerificationResult object.

#### Signature

`public Object clone()`



#### Return Value

Type: [VerificationResult](#verificationresult-class)

