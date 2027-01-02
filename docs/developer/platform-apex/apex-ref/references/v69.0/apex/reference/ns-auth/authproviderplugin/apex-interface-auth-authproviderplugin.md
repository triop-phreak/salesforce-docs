---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be765c5698392aacdefe693b489918b0ed83d8f621f1d5c837d44c4784d39c5b
title: AuthProviderPlugin Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/authproviderplugin/apex-interface-auth-authproviderplugin.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-auth-authproviderplugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af8514abf735129ec029617a1191716c6d9192b5901eb936ccfc6100bf6d978d
products:
  - Salesforce Platform
---

# AuthProviderPlugin Interface

This interface is deprecated. For new development, use the abstract class `Auth.AuthProviderPluginClass` to create a custom OAuth-based authentication provider plug-in for single sign-on in to Salesforce.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

Deprecated. Existing implementations that use `Auth.AuthProviderPlugin` still work. For new development, use `Auth.AuthProviderPluginClass`.

-   **[AuthProviderPlugin Methods](#authproviderplugin-methods)**  

-   **[AuthProviderPlugin Example Implementation](#authproviderplugin-example-implementation)**  


## AuthProviderPlugin Methods

The following methods are for `AuthProviderPlugin`, which, as of API version 39.0, is deprecated. Use themethods in `AuthProviderPluginClass` instead.

-   **[getCustomMetadataType()](#getcustommetadatatype)**  


    Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.

-   **[getUserInfo(authProviderConfiguration, response)](#getuserinfoauthproviderconfiguration-response)**  


    Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.

-   **[handleCallback(authProviderConfiguration, callbackState)](#handlecallbackauthproviderconfiguration-callbackstate)**  


    Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.

-   **[initiate(authProviderConfiguration, stateToPropagate)](#initiateauthproviderconfiguration-statetopropagate)**  


    Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.


**See Also**  


-   [Salesforce Help: Create a Custom External Authentication Provider](https://help.salesforce.com/HTViewHelpDoc?id=sso_provider_plugin_custom.htm)

### getCustomMetadataType()

Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.

#### Signature

`public String getCustomMetadataType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The custom metadata type API name for the authentication provider.

#### Usage

Returns the custom metadata type API name for a custom OAuth-based authentication provider for single sign-on to Salesforce. The `getCustomMetatadaType()` method returns only custom metadata type names. It does not return custom metadata record names.

### getUserInfo(authProviderConfiguration, response)

Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.

#### Signature

`public Auth.UserData getUserInfo(Map<String,String> authProviderConfiguration, Auth.AuthProviderTokenResponse response)`



#### Parameters

-   **_authProviderConfiguration_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    The configuration for the custom authentication provider. When you create a custom metadata type in Salesforce, the configuration populates with the custom metadata type default values. Or you can set the configuration with values you enter when you create the custom provider in Auth. Providers in Setup.

-   **_response_**:

    Type: [Auth.AuthProviderTokenResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/authprovidertokenresponse/apex-class-auth-authprovidertokenresponse.md#authprovidertokenresponse-class)

    The OAuth access token, OAuth secret or refresh token, and state provided by the authentication provider to authenticate the current user.


#### Return Value

Type: [Auth.UserData](https://developer.salesforce.com/docs/platform/apex-ref/references/userdata/apex-class-auth-userdata.md#userdataidentifier-firstname-lastname-fullname-email-link-username-locale-provider-siteloginurl-attributemap)

Creates a new instance of the `Auth.UserData` class.

#### Usage

Returns information from the custom authentication provider about the current user. The registration handler and other authentication provider flows use this information.

### handleCallback(authProviderConfiguration, callbackState)

Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.

#### Signature

`public Auth.AuthProviderTokenResponse handleCallback(Map<String,String> authProviderConfiguration, Auth.AuthProviderCallbackState callbackState)`



#### Parameters

-   **_authProviderConfiguration_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    The configuration for the custom authentication provider. When you create a custom metadata type in Salesforce, the configuration populates with the custom metadata type default values. Or you can set the configuration with values you enter when you create the custom provider in Auth. Providers in Setup.

-   **_callbackState_**:

    Type: [Auth.AuthProviderCallbackState](https://developer.salesforce.com/docs/platform/apex-ref/references/authprovidercallbackstate/apex-class-auth-authprovidercallbackstate.md#authprovidercallbackstate-class)

    The class that contains the HTTP headers, body, and queryParams of the authentication request.


#### Return Value

Type: [Auth.AuthProviderTokenResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/authprovidertokenresponse/apex-class-auth-authprovidertokenresponse.md#authprovidertokenresponse-class)

Creates an instance of the `AuthProviderTokenResponse` class.

#### Usage

Uses the authentication provider’s supported authentication protocol to return an OAuth access token, OAuth secret or refresh token, and the state passed in when the request for the current user was initiated.

### initiate(authProviderConfiguration, stateToPropagate)

Deprecated as of API version 39.0. Use the corresponding method in `Auth.AuthProviderPluginClass`.

#### Signature

`public System.PageReference initiate(Map<String,String> authProviderConfiguration, String stateToPropagate)`



#### Parameters

-   **_authProviderConfiguration_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    The configuration for the custom authentication provider. When you create a custom metadata type in Salesforce, the configuration populates with the custom metadata type default values. Or you can set the configuration with values you enter when you create the custom provider in Auth. Providers in Setup.

-   **_stateToPropagate_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The state passed in to initiate the authentication request for the user.


#### Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md#pagereference-class)

The URL of the page where the user is redirected for authentication.

#### Usage

Returns the URL where the user is redirected for authentication.

## AuthProviderPlugin Example Implementation

We’ve removed the example implementation for the `Auth.AuthProviderPlugin` interface because we’ve deprecated the interface and replaced it with an abstract class. See AuthProviderPluginClass Class.

