---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c98ff5cf7fee14d2ad9dd367d9ae5b0cef5563e4723b24655a51200d1853e100
title: OauthToken Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/oauthtoken/apex-class-auth-oauthtoken.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-oauthtoken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eaefc7c71a87505787bce5d00bfaded88bdcba1afb5d4d03bad7dc5f4d64665
products:
  - Salesforce Platform
---

# OauthToken Class

Contains a method to revoke OAuth access tokens and refresh tokens. This method supports opaque tokens and JSON Web Token (JWT)-based access tokens, including guest and named user JWT-based access tokens.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

When a client completes an authorization flow and is authorized to access Salesforce data, they’re issued an access token, which the client can use to make authenticated requests for protected Salesforce resources. The client can also use refresh tokens to get more access tokens. If you don’t want the client to access Salesforce data anymore, revoke its Salesforce tokens.

This class is distinct from the [`Auth.AuthToken`](https://developer.salesforce.com/docs/platform/apex-ref/references/authtoken/apex-class-auth-authtoken.md) class, which contains a method to revoke tokens issued by a third-party provider instead of Salesforce tokens.

-   **[OauthToken Methods](#oauthtoken-methods)**  


## OauthToken Methods

The following are methods for `OauthToken`.

-   **[revokeToken(type, authToken)](#revoketokentype-authtoken)**  


    Revokes Salesforce-issued OAuth tokens.


### `revokeToken(type, authToken)`

Revokes Salesforce-issued OAuth tokens.

#### Signature

`public static Boolean revokeToken(Auth.OauthTokenType type, String authToken)`



#### Parameters

-   **_type_**:

    Type: Auth.[OauthTokenType](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-oauthtoken.md)

    Specifies the type of token to be revoked. To revoke an opaque access token, use the `ACCESS_TOKEN` value. To revoke a refresh token and any associated access tokens, use the `REFRESH_TOKEN` value. To revoke a refresh token and associated access tokens, use the `DELETE_TOKEN` value. To revoke a JSON Web Token (JWT)-based access token, use the `ORG_JWT` value.

-   **_authToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The access token (opaque or JWT-based), refresh token, or delete token issued by Salesforce.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

The method returns `true` if successful, and `false` if not. For invalid or expired tokens, the method returns a [`NoDataFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/exception/apex-classes-exception-methods.md) exception.

