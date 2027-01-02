---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d232305376cfefca769496cf9f7d77a014e0e1f99cdf943e346af6d45edc21bd
title: TokenValidationResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/tokenvalidationresult/apex-class-auth-tokenvalidationresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-tokenvalidationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 371b141fd914d238280f2c03e5d0f65c59ca90dd60db676d369fb596124fe736
products:
  - Salesforce Platform
---

# TokenValidationResult Class

Contains methods that describe the result of the token validation performed by a token exchange handler using the `validateIncomingToken` method in the `Auth.Oauth2TokenExchangeHandler` class during the OAuth 2.0 token exchange flow.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

For a full example implementation that shows how to get information from the `TokenValidationResult` class, see [OAuth 2.0 Token Exchange Handler Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/token-exchange-handler.html).

## Example

Here’s is an example of the `Auth.TokenValidationResult` class.


```apex
global with sharing class TokenValidationResult {        
    global TokenValidationResult(Boolean valid) { this.isValid = valid; }
    
    global TokenValidationResult(Boolean isValid, Object data, Auth.UserData userData, 
        String token, Auth.OAuth2TokenExchangeType tokenType, String customErrorMsg) {
        
        this.isValid = isValid;
        this.data = data;
        this.userData = userData;
        this.token = token;
        this.tokenType = tokenType;
        this.customErrorMsg = customErrorMsg;
    
    }
    
    global Boolean isValid;
    global Object data; 
    global Auth.UserData userData;
    global String token;
    global Auth.OAuth2TokenExchangeType tokenType; //Enum
    global String customErrorMsg; //Custom error message that’s returned to the client if token validation fails 
    
    global Boolean isValid(){
        return isValid;
    }
    global Object getData(){
        return data;
    }
    global Auth.UserData getUserData(){
        return userData;
    }
    global String getToken(){
        return token;
    }
    global Auth.OAuth2TokenExchangeType getTokenType(){
        return tokenType;
    }
    global String getCustomErrorMessage(){
        return customErrorMsg;
    }
}
```

-   **[TokenValidationResult Constructors](#tokenvalidationresult-constructors)**  

-   **[TokenValidationResult Properties](#tokenvalidationresult-properties)**  

-   **[TokenValidationResult Methods](#tokenvalidationresult-methods)**  


## TokenValidationResult Constructors

The following are constructors for `TokenValidationResult`.

-   **[TokenValidationResult(isValid, data, userData, token, tokenType, customErrorMsg)](#tokenvalidationresultisvalid-data-userdata-token-tokentype-customerrormsg)**  


    Creates an instance of the `Auth.TokenValidationResult` class to describe the result of token validation performed during the OAuth 2.0 token exchange flow.

-   **[TokenValidationResult(valid)](#tokenvalidationresultvalid)**  


    Creates an instance of the `Auth.TokenValidationResult` class to describe a valid token validation result during the OAuth 2.0 token exchange flow.


### `TokenValidationResult(isValid, data, userData, token, tokenType, customErrorMsg)`

Creates an instance of the `Auth.TokenValidationResult` class to describe the result of token validation performed during the OAuth 2.0 token exchange flow.

#### Signature

`public TokenValidationResult(Boolean isValid, Object data, Auth.UserData userData, String token, Auth.OAuth2TokenExchangeType tokenType, String customErrorMsg)`



#### Parameters

-   **_isValid_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    If `true`, the token is valid.

-   **_data_**:

    Type:

    Object Stores

    custom data that isn’t stored in `userData`.

-   **_userData_**:

    Type: [Auth.UserData](https://developer.salesforce.com/docs/platform/apex-ref/references/userdata/apex-class-auth-userdata.md)

    Stores information about

    a Salesforce user.

-   **_token_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The token from the external identity provider.

-   **_tokenType_**:

    Type: Auth.[OAuth2TokenExchangeType](https://developer.salesforce.com/docs/platform/apex-ref/references/oauth2tokenexchangetype/apex-enum-auth-oauth2tokenexchangetype.md)

    The type of token from the external identity provider.

-   **_customErrorMsg_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A custom error message that’s returned if the token validation fails.


### `TokenValidationResult(valid)`

Creates an instance of the `Auth.TokenValidationResult` class to describe a valid token validation result during the OAuth 2.0 token exchange flow.

#### Signature

`public TokenValidationResult(Boolean valid)`



#### Parameters

-   **_valid_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates a valid token validation result.


## TokenValidationResult Properties

The following are properties for `TokenValidationResult`.

-   **[customErrorMsg](#customerrormsg)**  


    A custom error message that’s returned if token validation fails.

-   **[data](#data)**  


    Contains information about the user that isn’t stored in the `Auth.UserData` class, such as information obtained via callouts to the external identity provider.

-   **[isValid](#isvalid)**  


    Indicates whether the token is valid or not, based on the custom validation logic in your token exchange handler.

-   **[token](#token)**  


    The token from the external identity provider.

-   **[tokenType](#tokentype)**  


    The type of token from the external identity provider. It can be an access token, refresh token, ID token, SAML 2.0 assertion, or a JSON Web Token (JWT).

-   **[userData](#userdata)**  


    Information about the user that’s obtained from the identity provider’s token.


### `customErrorMsg`

A custom error message that’s returned if token validation fails.

#### Signature

`public String customErrorMsg {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `data`

Contains information about the user that isn’t stored in the `Auth.UserData` class, such as information obtained via callouts to the external identity provider.

#### Signature

`public Object data {get; set;}`



#### Property Value

Type: Object

### `isValid`

Indicates whether the token is valid or not, based on the custom validation logic in your token exchange handler.

#### Signature

`public Boolean isValid {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `token`

The token from the external identity provider.

#### Signature

`public String token {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `tokenType`

The type of token from the external identity provider. It can be an access token, refresh token, ID token, SAML 2.0 assertion, or a JSON Web Token (JWT).

#### Signature

`public Auth.OAuth2TokenExchangeType tokenType {get; set;}`



#### Property Value

Type: [Auth.OAuth2TokenExchangeType](https://developer.salesforce.com/docs/platform/apex-ref/references/oauth2tokenexchangetype/apex-enum-auth-oauth2tokenexchangetype.md)

### `userData`

Information about the user that’s obtained from the identity provider’s token.

#### Signature

`public Auth.UserData userData {get; set;}`



#### Property Value

Type: [Auth.UserData](https://developer.salesforce.com/docs/platform/apex-ref/references/userdata/apex-class-auth-userdata.md)

## TokenValidationResult Methods

The following are methods for `TokenValidationResult`.

-   **[getCustomErrorMessage()](#getcustomerrormessage)**  


    Retrieves the `CustomErrorMsg` that’s returned when token validation fails.

-   **[getData()](#getdata)**  


    Retrieves data from the identity provider token. This data can include custom data that isn’t stored in the `userData` property.

-   **[getToken()](#gettoken)**  


    Retrieves the token that was passed from the external identity provider.

-   **[getTokenType()](#gettokentype)**  


    Retrieves the type of token that was passed from the external identity provider.

-   **[getUserData()](#getuserdata)**  


    Retrieves information about the user. The user information can be obtained from the identity provider’s token or from callouts to the identity provider, if applicable.

-   **[isValid](#isvalid)**  


    Indicates whether the token is valid or not, based on the custom validation logic in your token exchange handler.


### `getCustomErrorMessage()`

Retrieves the `CustomErrorMsg` that’s returned when token validation fails.

#### Signature

`public String getCustomErrorMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getData()`

Retrieves data from the identity provider token. This data can include custom data that isn’t stored in the `userData` property.

#### Signature

`public Object getData()`



#### Return Value

Type: Object

### `getToken()`

Retrieves the token that was passed from the external identity provider.

#### Signature

`public String getToken()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getTokenType()`

Retrieves the type of token that was passed from the external identity provider.

#### Signature

`public Auth.OAuth2TokenExchangeType getTokenType()`



#### Return Value

Type: [Auth.OAuth2TokenExchangeType](https://developer.salesforce.com/docs/platform/apex-ref/references/oauth2tokenexchangetype/apex-enum-auth-oauth2tokenexchangetype.md)

### `getUserData()`

Retrieves information about the user. The user information can be obtained from the identity provider’s token or from callouts to the identity provider, if applicable.

#### Signature

`public Auth.UserData getUserData()`



#### Return Value

Type: [Auth.UserData](https://developer.salesforce.com/docs/platform/apex-ref/references/userdata/apex-class-auth-userdata.md)

### `isValid`

Indicates whether the token is valid or not, based on the custom validation logic in your token exchange handler.

#### Signature

`public Boolean isValid {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

