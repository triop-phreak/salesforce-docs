---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40fc23f6379e1243e804631cda7ad9993448eee1ff57a9c25bafa8a70d636c3b
title: Oauth2TokenExchangeHandler Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/oauth2tokenexchangehandler/apex-class-auth-oauth2tokenexchangehandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-oauth2tokenexchangehandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a3483415d77c6c65b2e9cc12a28286432fac433ac3671b747b79b8d60797535
products:
  - Salesforce Platform
---

# Oauth2TokenExchangeHandler Class

Use this class to create a token exchange handler that validates tokens from an external identity provider and maps the token’s subject to a Salesforce user during the OAuth 2.0 token exchange flow. The handler can also be used to create users by setting up a new User object and returning it to Salesforce for automatic insertion.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

See [Token Exchange Handler Validation and Subject Mapping](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/token-exchange-handler.html).

-   **[Oauth2TokenExchangeHandler Methods](#oauth2tokenexchangehandler-methods)**  


## Oauth2TokenExchangeHandler Methods

The following are methods for `Oauth2TokenExchangeHandler`.

-   **[getUserForTokenSubject(networkId, result, canCreateUser, appDeveloperName, appType)](#getuserfortokensubjectnetworkid-result-cancreateuser-appdevelopername-apptype)**  


    Finds the subject defined in the external identity provider’s token so that it can be mapped to a Salesforce subject.

-   **[validateIncomingToken(appDeveloperName, appType, incomingToken, tokenType)](#validateincomingtokenappdevelopername-apptype-incomingtoken-tokentype)**  


    Validates an access token, refresh token, ID token, SAML 2.0 assertion, or JWT passed from an external identity provider during the OAuth 2.0 token exchange flow.


### `getUserForTokenSubject(networkId, result, canCreateUser, appDeveloperName, appType)`

Finds the subject defined in the external identity provider’s token so that it can be mapped to a Salesforce subject.

#### Signature

`public User getUserForTokenSubject(Id networkId, Auth.TokenValidationResult result, Boolean canCreateUser, String appDeveloperName, Auth.IntegratingAppType appType)`



#### Parameters

-   **_networkId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The identifier for the Salesforce user, if one exists.

-   **_result_**:

    Type: [Auth.TokenValidationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/tokenvalidationresult/apex-class-auth-tokenvalidationresult.md)

    The result of the token validation performed by the `validateIncomingToken` method in the [Auth.Oauth2TokenExchangeHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-oauth2tokenexchangehandler.md) class.

-   **_canCreateUser_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Specifies whether the handler can set up a User object if no user exists. Salesforce automatically inserts the user into this object.

-   **_appDeveloperName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The developer name of the Salesforce connected app or external client app that’s being used to integrate your app with Salesforce.

-   **_appType_**:

    Type: [Auth.IntegratingAppType](https://developer.salesforce.com/docs/platform/apex-ref/references/integratingapptype/apex-enum-auth-integratingapptype.md)

    Specifies whether your app is integrated with Salesforce as a connected app or as an external client app.


#### Return Value

Type: [User](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm)

Returns a User object with the user information obtained from the token, from Salesforce, and from callouts to the identity provider, if applicable. The User object can be an existing user record or a new user that hasn’t been inserted in the database. If it’s a new user, Salesforce automatically inserts the user on behalf of the token exchange handler.

### `validateIncomingToken(appDeveloperName, appType, incomingToken, tokenType)`

Validates an access token, refresh token, ID token, SAML 2.0 assertion, or JWT passed from an external identity provider during the OAuth 2.0 token exchange flow.

#### Signature

`public Auth.TokenValidationResult validateIncomingToken(String appDeveloperName, Auth.IntegratingAppType appType, String incomingToken, Auth.OAuth2TokenExchangeType tokenType)`



#### Parameters

-   **_appDeveloperName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The developer name of the Salesforce connected app or external client app that’s being used to integrate your app with Salesforce.

-   **_appType_**:

    Type: [Auth.IntegratingAppType](https://developer.salesforce.com/docs/platform/apex-ref/references/integratingapptype/apex-enum-auth-integratingapptype.md)

    Specifies whether your app is integrated with Salesforce as a connected app or as an external client app.

-   **_incomingToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The token from the external identity provider.

-   **_tokenType_**:

    Type: [Auth.OAuth2TokenExchangeType](https://developer.salesforce.com/docs/platform/apex-ref/references/oauth2tokenexchangetype/apex-enum-auth-oauth2tokenexchangetype.md)

    The type of token from the external identity provider. It can be an access token, a refresh token, an ID token, a SAML 2.0 assertion, or any token that’s formatted as a JSON Web Token (JWT).


#### Return Value

Type: [Auth.TokenValidationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/tokenvalidationresult/apex-class-auth-tokenvalidationresult.md)

Returns information about whether the token is valid, data extracted from the token, the token itself, and the token type. It can also return a custom error message if the validation failed.

