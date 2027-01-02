---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd45bb7851defce2e1bfc5b423fe439c5addf04e4d576ca097432525afed6727
title: AuthProviderCallbackState Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/authprovidercallbackstate/apex-class-auth-authprovidercallbackstate.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-authprovidercallbackstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60b3527c4c6847353e026da896e314d1688b62f779d23482887429a382707416
products:
  - Salesforce Platform
---

# AuthProviderCallbackState Class

Provides request HTTP headers, body, and query parameters to the `AuthProviderPlugin.handleCallback` method for user authentication. This class allows you to group the information passed in rather than passing headers, body, and query parameters individually.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

-   **[AuthProviderCallbackState Constructors](#authprovidercallbackstate-constructors)**  

-   **[AuthProviderCallbackState Properties](#authprovidercallbackstate-properties)**  


**See Also**  


-   [handleCallback(authProviderConfiguration, callbackState)](https://developer.salesforce.com/docs/platform/apex-ref/ns-auth/authproviderplugin/apex-interface-auth-authproviderplugin.md#handlecallbackauthproviderconfiguration-callbackstate)

## AuthProviderCallbackState Constructors

The following are constructors for `AuthProviderCallbackState`.

-   **[AuthProviderCallbackState(headers, body, queryParameters)](#authprovidercallbackstateheaders-body-queryparameters)**  


    Creates an instance of the `AuthProviderCallbackState` class using the specified HTTP headers, body, and query parameters of the authentication request.


### AuthProviderCallbackState(headers, body, queryParameters)

Creates an instance of the `AuthProviderCallbackState` class using the specified HTTP headers, body, and query parameters of the authentication request.

#### Signature

`public AuthProviderCallbackState(Map<String,String> headers, String body, Map<String,String> queryParameters)`



#### Parameters

-   **_headers_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    The HTTP headers of the authentication request.

-   **_body_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The HTTP body of the authentication request.

-   **_queryParameters_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    The HTTP query parameters of the authentication request.


## AuthProviderCallbackState Properties

The following are properties for `AuthProviderCallbackState`.

-   **[body](#body)**  


    The HTTP body of the authentication request.

-   **[headers](#headers)**  


    The HTTP headers of the authentication request.

-   **[queryParameters](#queryparameters)**  


    The HTTP query parameters of the authentication request.


### body

The HTTP body of the authentication request.

#### Signature

`public String body {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### headers

The HTTP headers of the authentication request.

#### Signature

`public Map<String,String> headers {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### queryParameters

The HTTP query parameters of the authentication request.

#### Signature

`public Map<String,String> queryParameters {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

