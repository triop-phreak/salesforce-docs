---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47fbb865934194edcda153ba6de7c6f4f2e802886273af75ffebf18e8f14c381
title: UserData Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/userdata/apex-class-auth-userdata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-userdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 393c67883e7fa374dd93bd3858dcda27316870a5b4a4fe2942d8f174e6da0dc4
products:
  - Salesforce Platform
---

# UserData Class

Stores user information for authentication provider registration handlers, including handlers that implement the `Auth.RegistrationHandler` interface and handlers built using Flow Builder.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

For more information about using this class with the `Auth.RegistrationHandler` interface, see [Storing User Information and Getting Access Tokens](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_auth_plugin.htm#apex_auth_plugin_part2) in the `RegistrationHandler` Interface documentation.

For more information about using this class as an Apex-defined variable in a user registration flow, see [Example: Authentication Provider Registration Handler Flow](https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_example.htm) in Salesforce Help

-   **[UserData Constructors](#userdata-constructors)**  

-   **[UserData Properties](#userdata-properties)**  


## UserData Constructors

The following are constructors for `UserData`.

-   **[UserData(identifier, firstName, lastName, fullName, email, link, userName, locale, provider, siteLoginUrl, attributeMap)](#userdataidentifier-firstname-lastname-fullname-email-link-username-locale-provider-siteloginurl-attributemap)**  


    Creates a new instance of the `Auth.UserData` class using the specified arguments.

-   **[UserData(identifier, firstName, lastName, fullName, email, link, username, locale, provider, siteLoginUrl, attributeMap, idToken, userInfoJSONString)](#userdataidentifier-firstname-lastname-fullname-email-link-username-locale-provider-siteloginurl-attributemap-idtoken-userinfojsonstring)**  


    Creates an instance of the Auth.UserData class that includes the ID token and user info response from the identity provider, if returned during single sign-on.


### UserData(identifier, firstName, lastName, fullName, email, link, userName, locale, provider, siteLoginUrl, attributeMap)

Creates a new instance of the `Auth.UserData` class using the specified arguments.

#### Signature

`public UserData(String identifier, String firstName, String lastName, String fullName, String email, String link, String userName, String locale, String provider, String siteLoginUrl, Map<String,String> attributeMap)`



#### Parameters

-   **_identifier_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    An identifier from the third party for the authenticated user, such as the Facebook user number or the Salesforce user ID.

-   **_firstName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The first name of the authenticated user, according to the third party.

-   **_lastName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The last name of the authenticated user, according to the third party.

-   **_fullName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The full name of the authenticated user, according to the third party.

-   **_email_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The email address of the authenticated user, according to the third party.

-   **_link_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A stable link for the authenticated user such as `https://www.facebook.com/MyUsername`.

-   **_userName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The username of the authenticated user in the third party.

-   **_locale_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The standard locale string for the authenticated user.

-   **_provider_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The service used to log in, such as Facebook or Janrain.

-   **_siteLoginUrl_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The site login page URL passed in if used with a site; `null` otherwise.

-   **_attributeMap_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    A map of data from the third party, in case the handler has to access non-standard values. For example, when using Janrain as a provider, the fields Janrain returns in its `accessCredentials` dictionary are placed into the `attributeMap`. These fields vary by provider.


### `UserData(identifier, firstName, lastName, fullName, email, link, username, locale, provider, siteLoginUrl, attributeMap, idToken, userInfoJSONString)`

Creates an instance of the Auth.UserData class that includes the ID token and user info response from the identity provider, if returned during single sign-on.

#### Signature

`public UserData(String identifier, String firstName, String lastName, String fullName, String email, String link, String username, String locale, String provider, String siteLoginUrl, Map<String,String> attributeMap, String idToken, String userInfoJSONString)`



#### Parameters

-   **_identifier_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    An identifier from the third party for the authenticated user, such as the Facebook user number or the Salesforce user ID.

-   **_firstName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The first name of the authenticated user, according to the third party.

-   **_lastName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The last name of the authenticated user, according to the third party.

-   **_fullName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The full name of the authenticated user, according to the third party.

-   **_email_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The email address of the authenticated user, according to the third party.

-   **_link_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A stable link for the authenticated user such as `https://www.facebook.com/MyUsername`.

-   **_username_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The username of the authenticated user in the third party.

-   **_locale_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The standard locale string for the authenticated user.

-   **_provider_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The service used to log in, such as Facebook or Janrain.

-   **_siteLoginUrl_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The site login page URL passed in if used with a site; `null` otherwise.

-   **_attributeMap_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> A map of data from the third party, in case the handler has to access non-standard values. For example, when using Janrain as a provider, the fields Janrain returns in its `accessCredentials` dictionary are placed into the _attributeMap_. These fields vary by provider.

-   **_idToken_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    If provided by the third party, the ID token, formatted as an encoded JWT. The ID token contains claims with information about the authenticated user.

-   **_userInfoJSONString_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    If provided by the third party, the user info response, formatted as a JSON object that has been serialized into a string.


## UserData Properties

The following are properties for `UserData`.

-   **[identifier](#identifier)**  


    An identifier from the third party for the authenticated user, such as the Facebook user number or the Salesforce user ID.

-   **[firstName](#firstname)**  


    The first name of the authenticated user, according to the third party.

-   **[lastName](#lastname)**  


    The last name of the authenticated user, according to the third party.

-   **[fullName](#fullname)**  


    The full name of the authenticated user, according to the third party.

-   **[email](#email)**  


    The email address of the authenticated user, according to the third party.

-   **[link](#link)**  


    A stable link for the authenticated user such as `https://www.facebook.com/MyUsername`.

-   **[username](#username)**  


    The username of the authenticated user in the third party.

-   **[locale](#locale)**  


    The standard locale string for the authenticated user.

-   **[provider](#provider)**  


    The service used to log in, such as Facebook or Janrain.

-   **[siteLoginUrl](#siteloginurl)**  


    The site login page URL passed in if used with a site; `null` otherwise.

-   **[attributeMap](#attributemap)**  


    A map of data from the third party, in case the handler has to access non-standard values. For example, when using Janrain as a provider, the fields Janrain returns in its `accessCredentials` dictionary are placed into the `attributeMap`. These fields vary by provider.

-   **[idToken](#idtoken)**  


    If provided, the ID token from the third party, formatted as an encoded JWT. The ID token contains claims with information about the authenticated user.

-   **[userInfoJSONString](#userinfojsonstring)**  


    If provided, the user info response from the third party. The user info response is a JSON object containing user attributes. When used in this property, the JSON object is serialized into a string.

-   **[idTokenJSONString](#idtokenjsonstring)**  


    If provided, the ID token from the third party. The ID token is formatted as a JSON Web Token (JWT) containing claims with information about the user. When used in this property, the ID token is serialized into a string.


### identifier

An identifier from the third party for the authenticated user, such as the Facebook user number or the Salesforce user ID.

#### Signature

`public String identifier {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### firstName

The first name of the authenticated user, according to the third party.

#### Signature

`public String firstName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### lastName

The last name of the authenticated user, according to the third party.

#### Signature

`public String lastName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### fullName

The full name of the authenticated user, according to the third party.

#### Signature

`public String fullName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### email

The email address of the authenticated user, according to the third party.

#### Signature

`public String email {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### link

A stable link for the authenticated user such as `https://www.facebook.com/MyUsername`.

#### Signature

`public String link {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### username

The username of the authenticated user in the third party.

#### Signature

`public String username {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### locale

The standard locale string for the authenticated user.

#### Signature

`public String locale {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### provider

The service used to log in, such as Facebook or Janrain.

#### Signature

`public String provider {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### siteLoginUrl

The site login page URL passed in if used with a site; `null` otherwise.

#### Signature

`public String siteLoginUrl {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### attributeMap

A map of data from the third party, in case the handler has to access non-standard values. For example, when using Janrain as a provider, the fields Janrain returns in its `accessCredentials` dictionary are placed into the `attributeMap`. These fields vary by provider.

#### Signature

`public Map<String, String> attributeMap {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `idToken`

If provided, the ID token from the third party, formatted as an encoded JWT. The ID token contains claims with information about the authenticated user.

#### Signature

`public String idToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `userInfoJSONString`

If provided, the user info response from the third party. The user info response is a JSON object containing user attributes. When used in this property, the JSON object is serialized into a string.

#### Signature

`public String userInfoJSONString {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `idTokenJSONString`

If provided, the ID token from the third party. The ID token is formatted as a JSON Web Token (JWT) containing claims with information about the user. When used in this property, the ID token is serialized into a string.

#### Signature

`public String idTokenJSONString {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

