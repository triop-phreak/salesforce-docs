---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 356e6c031e44196cd95a8a6fa1ec8f7c7ccad1c9506f8644ab1a8292952e83df
title: OAuthRefreshResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/oauthrefreshresult/apex-class-auth-oauthrefreshresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-oauthrefreshresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1fa40b5c8e26b2ad9494ab7765423e71e2fe84d06110243d416d17a7c341090
products:
  - Salesforce Platform
---

# OAuthRefreshResult Class

Stores the result of an `AuthProviderPluginClass` refresh method. OAuth authentication flow provides a refresh token that can be used to get a new access token. Access tokens have a limited lifetime as specified by the session timeout value. When an access token expires, use a refresh token to get a new access token.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

The `OAuthRefreshResult` class contains the parameters, `accessToken`, `refreshToken`, and `error`, all of which are of type `string`. For a code example, see .

-   **[OAuthRefreshResult Constructors](#oauthrefreshresult-constructors)**  

-   **[OAuthRefreshResult Properties](#oauthrefreshresult-properties)**  


## OAuthRefreshResult Constructors

The following are constructors for `OAuthRefreshResult`.

-   **[OAuthRefreshResult(accessToken, refreshToken, error)](#oauthrefreshresultaccesstoken-refreshtoken-error)**  


    Creates an instance of the `OAuthRefreshResult` class using the specified access token, refresh token, and error for a custom authentication provider plug-in.

-   **[OAuthRefreshResult(accessToken, refreshToken)](#oauthrefreshresultaccesstoken-refreshtoken)**  


    Creates an instance of the `OAuthRefreshResult` class using the specified access token and refresh token for a custom authentication provider plug-in. Use this method when you know that the refresh was successful.


### OAuthRefreshResult(accessToken, refreshToken, error)

Creates an instance of the `OAuthRefreshResult` class using the specified access token, refresh token, and error for a custom authentication provider plug-in.

#### Signature

`public OAuthRefreshResult(String accessToken, String refreshToken, String error)`



#### Parameters

-   **_accessToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    OAuth access token

    for the user who is currently logged in.

-   **_refreshToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    OAuth refresh token

    for the user who is currently logged in.

-   **_error_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Error that occurred

    when a user attempted to authenticate with the custom authentication provider.


### OAuthRefreshResult(accessToken, refreshToken)

Creates an instance of the `OAuthRefreshResult` class using the specified access token and refresh token for a custom authentication provider plug-in. Use this method when you know that the refresh was successful.

#### Signature

`public OAuthRefreshResult(String accessToken, String refreshToken)`



#### Parameters

-   **_accessToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The OAuth access token for the user who is logged in.

-   **_refreshToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The OAuth refresh token for the user who is logged in.


## OAuthRefreshResult Properties

The following are properties for `OAuthRefreshResult`.

-   **[accessToken](#accesstoken)**  


    The OAuth access token for the user who is currently logged in.

-   **[error](#error)**  


    Error that occurs when a user unsuccessfully attempts to authenticate with the custom authentication provider.

-   **[refreshToken](#refreshtoken)**  


    The OAuth refresh token for the user who is currently logged in.


### accessToken

The OAuth access token for the user who is currently logged in.

#### Signature

`public String accessToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### error

Error that occurs when a user unsuccessfully attempts to authenticate with the custom authentication provider.

#### Signature

`public String error {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### refreshToken

The OAuth refresh token for the user who is currently logged in.

#### Signature

`public String refreshToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

