---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff341a63d3685f6f00bb689438262a265159f42d02d8bf1e8a8ec9cb7482463
title: AuthRequestResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/authrequestresponse/apex-class-richmessaging-authrequestresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-authrequestresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1890f97b946dd53a3cecbc4fa0ce66fef1369ba9c27f1c7804fee92ed6238454
products:
  - Salesforce Platform
---

# AuthRequestResponse Class

This class contains authorization request response data.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[AuthRequestResponse Constructors](#authrequestresponse-constructors)**  

-   **[AuthRequestResponse Methods](#authrequestresponse-methods)**  


## AuthRequestResponse Constructors

The following are constructors for `AuthRequestResponse`.

-   **[AuthRequestResponse(accessToken, contextRecordId, authProviderName)](#authrequestresponseaccesstoken-contextrecordid-authprovidername)**  


    Creates a new instance of the `RichMessaging.AuthRequestResponse` class.


### `AuthRequestResponse(accessToken, contextRecordId, authProviderName)`

Creates a new instance of the `RichMessaging.AuthRequestResponse` class.

#### Signature

`public AuthRequestResponse(String accessToken, String contextRecordId, String authProviderName)`



#### Parameters

-   **_accessToken_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The authorization access token.
-   **_contextRecordId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The context record ID.
-   **_authProviderName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The provider name.

## AuthRequestResponse Methods

The following are methods for `AuthRequestResponse`.

-   **[getAccessToken()](#getaccesstoken)**  


    Gets the authorization access token.

-   **[getAuthProviderName()](#getauthprovidername)**  


    Get the authorization provider name.

-   **[getContextRecordId()](#getcontextrecordid)**  


    Gets the context record ID.


### `getAccessToken()`

Gets the authorization access token.

#### Signature

`public String getAccessToken()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The access token.

### `getAuthProviderName()`

Get the authorization provider name.

#### Signature

`public String getAuthProviderName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The authorization provider name.

### `getContextRecordId()`

Gets the context record ID.

#### Signature

`public String getContextRecordId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The context record ID.

