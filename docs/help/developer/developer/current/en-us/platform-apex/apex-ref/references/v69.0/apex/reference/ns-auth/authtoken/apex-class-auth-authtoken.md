---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c10fefd63382a19b6a46d6202c2d5920d858d62fbe317b6e148ce2a868ecf75b
title: AuthToken Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/authtoken/apex-class-auth-authtoken.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-authtoken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0e859451466d9d9ddaf21e180af986bdba73eaa915ba766240e511aab71eed9
products:
  - Salesforce Platform
---

# AuthToken Class

Contains methods for getting and revoking access and refresh tokens that are issued when a user logs in via a single sign-on (SSO) flow that uses an authentication provider, such as Facebook.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

To authenticate users via an authentication provider, you must create a class that implements the [`Auth.RegistrationHandler` interface](https://developer.salesforce.com/docs/platform/apex-ref/references/registrationhandler/apex-auth-plugin.md). When a user logs in to Salesforce via a provider such as Facebook, they’re issued an access token and in some cases, a refresh token. To retrieve and revoke these tokens, use the methods in the `Auth.AuthToken` class.

## AuthToken Methods

The following are methods for `AuthToken`. All methods are static.

-   **[getAccessToken(authProviderId, providerName)](#getaccesstokenauthproviderid-providername)**  


    Returns an access token for the current user using the specified 18-character identifier of an AuthProvider definition in your org and the proper name of the provider, such as Salesforce or Facebook.

-   **[getAccessTokenMap(authProviderId, providerName)](#getaccesstokenmapauthproviderid-providername)**  


    Returns a map from the provider’s identifier to the access token for the currently logged-in Salesforce user. The identifier value depends on the provider. For example, for Salesforce, it’s the user ID, while for Facebook, it’s the user number.

-   **[refreshAccessToken(authProviderId, providerName, oldAccessToken)](#refreshaccesstokenauthproviderid-providername-oldaccesstoken)**  


    Returns a map from the third-party provider’s identifier containing a refreshed access token for the currently logged-in Salesforce user.

-   **[revokeAccess(authProviderId, providerName, userId, remoteIdentifier)](#revokeaccessauthproviderid-providername-userid-remoteidentifier)**  


    Revokes the access token for a specified SSO user from a provider such as Facebook. You can use this method only if the `IsNotSsoUsable` field on the associated ThirdPartyAccountLink object is set to `false`.


### getAccessToken(authProviderId, providerName)

Returns an access token for the current user using the specified 18-character identifier of an AuthProvider definition in your org and the proper name of the provider, such as Salesforce or Facebook.

#### Signature

`public static String getAccessToken(String authProviderId, String providerName)`



#### Parameters

-   **_authProviderId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_providerName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The proper name of the provider. Here are valid values for each provider type.

    -   Apple—`Apple`
    -   Custom—For a custom authentication provider, use the value in the `FriendlyName` field on the [AuthProvider object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authprovider.htm), such as `MyProvider`.
    -   Facebook—`Facebook`
    -   GitHub—`GitHub`
    -   Google—`Google`
    -   Janrain—Use the proper name of the third party, such as `Yahoo!`.
    -   LinkedIn—`LinkedIn`
    -   Microsoft—`Microsoft`
    -   Microsoft Access Control Service—`Microsoft Access Control Service`
    -   MuleSoft—`MuleSoft`
    -   Open ID Connect—`Open ID Connect`
    -   Salesforce—`Salesforce`
    -   Slack—`Slack`
    -   Twitter—This method doesn’t support the Twitter authentication provider.
    **note:** The `providerName` value that you pass into this method can be different from the value that’s returned if you query the `ProviderType` field on the AuthProvider object. For example, for Open ID Connect providers, `OpenIdConnect` is the `ProviderType` value for the AuthProvider object, but the expected `providerName` is `Open ID Connect`.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getAccessTokenMap(authProviderId, providerName)

Returns a map from the provider’s identifier to the access token for the currently logged-in Salesforce user. The identifier value depends on the provider. For example, for Salesforce, it’s the user ID, while for Facebook, it’s the user number.

#### Signature

`public static Map<String, String> getAccessTokenMap(String authProviderId, String providerName)`

#### Parameters

-   **_authProviderId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_providerName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The proper name of the provider. Here are valid values for each provider type.

    -   Apple—`Apple`
    -   Custom—For a custom authentication provider, use the value in the `FriendlyName` field on the [AuthProvider object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authprovider.htm), such as `MyProvider`.
    -   Facebook—`Facebook`
    -   GitHub—`GitHub`
    -   Google—`Google`
    -   Janrain—Use the proper name of the third party, such as `Yahoo!`.
    -   LinkedIn—`LinkedIn`
    -   Microsoft—`Microsoft`
    -   Microsoft Access Control Service—`Microsoft Access Control Service`
    -   MuleSoft—`MuleSoft`
    -   Open ID Connect—`Open ID Connect`
    -   Salesforce—`Salesforce`
    -   Slack—`Slack`
    -   Twitter—This method doesn’t support the Twitter authentication provider.
    **note:** The `providerName` value that you pass into this method can be different from the value that’s returned if you query the `ProviderType` field on the AuthProvider object. For example, for Open ID Connect providers, `OpenIdConnect` is the `ProviderType` value for the AuthProvider object, but the expected `providerName` is `Open ID Connect`.


#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### refreshAccessToken(authProviderId, providerName, oldAccessToken)

Returns a map from the third-party provider’s identifier containing a refreshed access token for the currently logged-in Salesforce user.

#### Signature

`public static Map<String, String> refreshAccessToken(String authProviderId, String providerName, String oldAccessToken)`



#### Parameters

-   **_authProviderId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_providerName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The proper name of the third party. Here are valid values for each provider type.

    -   Apple—`Apple`
    -   Custom—For a custom authentication provider, use the value in the `FriendlyName` field on the [AuthProvider object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authprovider.htm), such as `MyProvider`.
    -   Facebook—`Facebook`
    -   GitHub—`GitHub`
    -   Google—`Google`
    -   Janrain—Use the proper name of the third party, such as `Yahoo!`.
    -   LinkedIn—`LinkedIn`
    -   Microsoft—`Microsoft`
    -   Microsoft Access Control Service—`Microsoft Access Control Service`
    -   MuleSoft—`MuleSoft`
    -   Open ID Connect—`Open ID Connect`
    -   Salesforce—`Salesforce`
    -   Slack—`Slack`
    -   Twitter—This method doesn’t support the Twitter authentication provider.
    **note:** The `providerName` value that you pass into this method can be different from the value that’s returned if you query the `ProviderType` field on the AuthProvider object. For example, for Open ID Connect providers, `OpenIdConnect` is the `ProviderType` value for the AuthProvider object, but the expected `providerName` is `Open ID Connect`.

-   **_oldAccessToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

#### Usage

The returned map contains `AccessToken` and `RefreshError` keys. Evaluate the keys in the response to check if the request was successful. For a successful request, the `RefreshError` value is `null`, and `AccessToken` is a token value. For an unsuccessful request, the `RefreshError` value is an error message, and the `AccessToken` value is `null`.

When successful, this method updates the token stored in the database, which you can get using `Auth.AuthToken.getAccessToken()`.

If you’re using an OpenID Connect authentication provider, an `id_token` isn’t required in the response from the provider. If a **Token Issuer** is specified in the **Auth. Provider** settings and an `id_token` is provided anyway, Salesforce verifies it.

#### Example


```apex
String accessToken = Auth.AuthToken.getAccessToken('0SOD000000000DeOAI', 'Open ID Connect');
Map<String, String> responseMap = Auth.AuthToken.refreshAccessToken('0SOD000000000DeOAI', 'Open ID Connect', accessToken);
```

A successful request includes the access token in the response.


```apex
 (RefreshError,null)(AccessToken,00DD00000007BhE!AQkAQFzj...)
```

### revokeAccess(authProviderId, providerName, userId, remoteIdentifier)

Revokes the access token for a specified SSO user from a provider such as Facebook. You can use this method only if the `IsNotSsoUsable` field on the associated ThirdPartyAccountLink object is set to `false`.

#### Signature

`public static Boolean revokeAccess(String authProviderId, String providerName, String userId, String remoteIdentifier)`



#### Parameters

-   **_authProviderId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the authentication provider in Salesforce.

-   **_providerName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of the third party. Here are valid `providerName` values for each provider type.

    **important:** The `providerName` value that you pass into this method must be lowercase.

    -   Apple—`apple`
    -   Custom—For a custom authentication provider, use a lowercase version of the value in the `FriendlyName` field on the [AuthProvider object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authprovider.htm). For example, if the `FriendlyName` is `MyProvider`, use `myprovider`.
    -   Facebook—`facebook`
    -   GitHub—`github`
    -   Google—`google`
    -   Janrain—Use a lowercase version of the name of the third party, such as `yahoo!`.
    -   LinkedIn—`linkedin`
    -   Microsoft—`microsoft`
    -   Microsoft Access Control Service—`microsoft access control service`
    -   MuleSoft—`mulesoft`
    -   Open ID Connect—`open id connect`
    -   Salesforce—`salesforce`
    -   Slack—`slack`
    -   Twitter—`twitter`
    **note:** The `providerName` that you pass into this method is different from the value that you get if you query the `ProviderType` field on the AuthProvider object. For example, for Open ID Connect providers, the `providerType` value for the AuthProvider object is `OpenIdConnect`, but the `providerName` for the `revokeAccess` method is `open id connect`.

-   **_userId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The 15-character ID for the user whose access is being revoked.

-   **_remoteIdentifier_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The unique ID for the user in the third-party system (this value is in the associated ThirdPartyAccountLink standard object).


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

The return value is `true` if the `revokeAccess()` operation is successful; otherwise `false`.

#### Example

The following example revokes a Facebook user's access token.


```apex
Auth.AuthToken.revokeAccess('0SOxx00000#####', 'facebook', '005xx00000#####', 'ThirdPartyIdentifier_exist214176560#####');

```

