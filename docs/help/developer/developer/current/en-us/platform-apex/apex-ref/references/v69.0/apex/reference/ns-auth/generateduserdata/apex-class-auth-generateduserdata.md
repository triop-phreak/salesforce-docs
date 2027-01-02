---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd96e32600159249c494bbc40322047ae4cf4f0128b6610a89c8658280837ee
title: GeneratedUserData Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/generateduserdata/apex-class-auth-generateduserdata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-generateduserdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd9398bba3c7c94469f4100867f6c395cdb68079a13984d7ad7f92cb8b26b3e9
products:
  - Salesforce Platform
---

# GeneratedUserData Class

Stores the output of the Generate User Data invocable action, which you can access in Flow Builder.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

For single sign-on (SSO) implementations that use the authentication provider framework, you must set up a registration handler that creates and updates users who log in via the identity provider. In some cases, the identity provider doesn't return enough information to create a user record in Salesforce. If you use Flow Builder for your registration handler, you can use the Generate User Data invocable action to help you create complete user records. This action generates placeholder data for all required fields for the User object.

The `Auth.GeneratedUserData` class stores the output of this action. Use the output as an Apex-defined variable in the flow. When you create a user, reference specific properties from this class to set values for required fields.

For more information, see these resources in Salesforce Help.

-   [Flow Core Action: Generate User Data](http://platform.flow_ref_elements_actions_generate_user_data.htm)
-   [Example: Authentication Provider Registration Handler Flow](https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_example.htm)

-   **[GeneratedUserData Constructors](#generateduserdata-constructors)**  

-   **[GeneratedUserData Properties](#generateduserdata-properties)**  


## GeneratedUserData Constructors

The following are constructors for `GeneratedUserData`.

-   **[GeneratedUserData(firstName, lastName, email, username, alias, languageLocaleKey, localesIdKey, emailEncodingKey, timeZoneSidKey)](#generateduserdatafirstname-lastname-email-username-alias-languagelocalekey-localesidkey-emailencodingkey-timezonesidkey)**  


    The Generate User Data action in Flow Builder uses this constructor to create an instance of the `Auth.GeneratedUserData` class.


### `GeneratedUserData(firstName, lastName, email, username, alias, languageLocaleKey, localesIdKey, emailEncodingKey, timeZoneSidKey)`

The Generate User Data action in Flow Builder uses this constructor to create an instance of the `Auth.GeneratedUserData` class.

#### Signature

`public GeneratedUserData(String firstName, String lastName, String email, String username, String alias, String languageLocaleKey, String localesIdKey, String emailEncodingKey, String timeZoneSidKey)`



#### Parameters

-   **_firstName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    a generated placeholder value for the user's first name. The generated value is `placeholder-first-name`.

-   **_lastName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    a generated placeholder value for the user's last name, also known as family name. The generated value is `placeholder-last-name`.

-   **_email_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    a generated placeholder value for the user's email address. The generated value is `placeholder-email@example.com`.

-   **_username_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    a generated placeholder value for the user's username. The generated value is `placeholder-username<unique 14-character number>@example com`, such as `placeholder-username17370000000000@example com`.

-   **_alias_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    a generated placeholder value for the user's alias. The generated value is `alias`.

-   **_languageLocaleKey_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    the default value for the user's language, such as `en_US` for English. The default value is the language for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

-   **_localesIdKey_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    the default value for the user's locale, defined using two-letter International Organization for Standardization (ISO) codes. For example, `en_US` indicates English (United States). The default value is the language for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

-   **_emailEncodingKey_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    the default value for the email encoding type for the user, such as `UTF-8`. The email encoding type determines how Salesforce encodes characters in outgoing emails. The default value is the email encoding key for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

-   **_timeZoneSidKey_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Stores

    the default value for the user's time zone, such as `GMT-07:00) Pacific Daylight Time (America/Los_Angeles)`. The time zone is defined using region and key city according to ISO standards. The default value is the time zone for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.


## GeneratedUserData Properties

The following are properties for `GeneratedUserData`.

-   **[alias](#alias)**  


    Stores a generated placeholder value for the user's alias. The placeholder value is `alias`.

-   **[email](#email)**  


    Stores a generated placeholder value for the user's email address. The placeholder value is `placeholder-email@example.com`.

-   **[emailEncodingKey](#emailencodingkey)**  


    Stores the default value for the email encoding type for the user, such as `UTF-8`. The email encoding type determines how Salesforce encodes characters in outgoing emails. The default value is the email encoding key for the execution user specified in the Run As field in the authentication provider definition.

-   **[firstName](#firstname)**  


    Stores a generated placeholder value for the user's first name. The placeholder value is `placeholder-first-name`.

-   **[languageLocaleKey](#languagelocalekey)**  


    Stores the default value for the user's language, such as `en_US` for English. The default value is the language for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

-   **[lastName](#lastname)**  


    Stores a generated placeholder value for the user's last name, also known as family name. The placeholder value is `placeholder-last-name`.

-   **[localesIdKey](#localesidkey)**  


    Stores the default value for the user's locale, defined using two-letter International Organization for Standardization (ISO) codes. For example, `en_US` indicates English (United States). The default value is the language for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

-   **[timeZoneSidKey](#timezonesidkey)**  


    Stores the default value for the user's time zone, such as `(GMT-07:00) Pacific Daylight Time (America/Los_Angeles)`. The time zone is defined using region and key city according to ISO standards. The default value is the time zone for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

-   **[username](#username)**  


    Stores a generated placeholder value for the user's username. The placeholder value is `placeholder-username<unique 14-character number>@example com`, such as `placeholder-username17370000000000@example com`.


### `alias`

Stores a generated placeholder value for the user's alias. The placeholder value is `alias`.

#### Signature

`public String alias {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `email`

Stores a generated placeholder value for the user's email address. The placeholder value is `placeholder-email@example.com`.

#### Signature

`public String email {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `emailEncodingKey`

Stores the default value for the email encoding type for the user, such as `UTF-8`. The email encoding type determines how Salesforce encodes characters in outgoing emails. The default value is the email encoding key for the execution user specified in the Run As field in the authentication provider definition.

#### Signature

`public String emailEncodingKey {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `firstName`

Stores a generated placeholder value for the user's first name. The placeholder value is `placeholder-first-name`.

#### Signature

`public String firstName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `languageLocaleKey`

Stores the default value for the user's language, such as `en_US` for English. The default value is the language for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

#### Signature

`public String languageLocaleKey {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lastName`

Stores a generated placeholder value for the user's last name, also known as family name. The placeholder value is `placeholder-last-name`.

#### Signature

`public String lastName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `localesIdKey`

Stores the default value for the user's locale, defined using two-letter International Organization for Standardization (ISO) codes. For example, `en_US` indicates English (United States). The default value is the language for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

#### Signature

`public String localesIdKey {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `timeZoneSidKey`

Stores the default value for the user's time zone, such as `(GMT-07:00) Pacific Daylight Time (America/Los_Angeles)`. The time zone is defined using region and key city according to ISO standards. The default value is the time zone for the registration handler execution user. The execution user is specified in the Run As field in the authentication provider definition.

#### Signature

`public String timeZoneSidKey {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `username`

Stores a generated placeholder value for the user's username. The placeholder value is `placeholder-username<unique 14-character number>@example com`, such as `placeholder-username17370000000000@example com`.

#### Signature

`public String username {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

