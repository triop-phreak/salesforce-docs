---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb75b130d67d95a20dc114094aacdb5ee9a9777e729da909587ae30e2407c692
title: AuthProviderTokenResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/authprovidertokenresponse/apex-class-auth-authprovidertokenresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-authprovidertokenresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12ee6ee6cbb7320d49485fca48033ae41dd8adaea6d767b2715f1ef4dceb4c68
products:
  - Salesforce Platform
---

# AuthProviderTokenResponse Class

Stores the response from the `AuthProviderPlugin.handleCallback` method.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

-   **[AuthProviderTokenResponse Constructors](#authprovidertokenresponse-constructors)**  

-   **[AuthProviderTokenResponse Properties](#authprovidertokenresponse-properties)**  


## AuthProviderTokenResponse Constructors

The following are constructors for `AuthProviderTokenResponse`.

-   **[AuthProviderTokenResponse(provider, oauthToken, oauthSecretOrRefreshToken, state)](#authprovidertokenresponseprovider-oauthtoken-oauthsecretorrefreshtoken-state)**  


    Creates an instance of the `AuthProviderTokenResponse` class for a custom authentication provider plug-in using the specified arguments.

-   **[AuthProviderTokenResponse(provider, oauthToken, oauthSecretOrRefreshToken, state, idToken)](#authprovidertokenresponseprovider-oauthtoken-oauthsecretorrefreshtoken-state-idtoken)**  


    Creates an instance of the AuthProviderTokenResponse class for a custom authentication provider plug-in using the specified arguments. This constructor includes a parameter for the ID token.


### AuthProviderTokenResponse(provider, oauthToken, oauthSecretOrRefreshToken, state)

Creates an instance of the `AuthProviderTokenResponse` class for a custom authentication provider plug-in using the specified arguments.

#### Signature

`public AuthProviderTokenResponse(String provider, String oauthToken, String oauthSecretOrRefreshToken, String state)`



#### Parameters

-   **_provider_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The custom authentication provider.

-   **_oauthToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The OAuth access token.

-   **_oauthSecretOrRefreshToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The OAuth secret or refresh token for the currently logged-in user.

-   **_state_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The state passed in to initiate the authentication request for the user.


### `AuthProviderTokenResponse(provider, oauthToken, oauthSecretOrRefreshToken, state, idToken)`

Creates an instance of the AuthProviderTokenResponse class for a custom authentication provider plug-in using the specified arguments. This constructor includes a parameter for the ID token.

#### Signature

`public AuthProviderTokenResponse(String provider, String oauthToken, String oauthSecretOrRefreshToken, String state, String idToken)`



#### Parameters

-   **_provider_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The custom authentication provider.
-   **_oauthToken_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The OAuth access token.
-   **_oauthSecretOrRefreshToken_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The OAuth secret or refresh token for the currently logged-in user.
-   **_state_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The state passed in to initiate the authentication request for the user.
-   **_idToken_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID token in encoded JWT format.

## AuthProviderTokenResponse Properties

The following are properties for `AuthProviderTokenResponse`.

-   **[oauthSecretOrRefreshToken](#oauthsecretorrefreshtoken)**  


    The OAuth secret or refresh token for the currently logged-in user.

-   **[oauthToken](#oauthtoken)**  


    The OAuth access token.

-   **[provider](#provider)**  


    The authentication provider.

-   **[state](#state)**  


    The state passed in to initiate the authentication request for the user.

-   **[idToken](#idtoken)**  


    The ID token from the third party in encoded JWT format.


### oauthSecretOrRefreshToken

The OAuth secret or refresh token for the currently logged-in user.

#### Signature

`public String oauthSecretOrRefreshToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### oauthToken

The OAuth access token.

#### Signature

`public String oauthToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### provider

The authentication provider.

#### Signature

`public String provider {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### state

The state passed in to initiate the authentication request for the user.

#### Signature

`public String state {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `idToken`

The ID token from the third party in encoded JWT format.

#### Signature

`public String idToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

