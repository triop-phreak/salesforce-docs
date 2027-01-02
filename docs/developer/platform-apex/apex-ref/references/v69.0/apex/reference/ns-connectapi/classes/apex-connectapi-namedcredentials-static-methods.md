---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9032eff25b3390ea695bd3070f3a5f192000c532fa81ef379993c1398098588
title: NamedCredentials Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-namedcredentials-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-namedcredentials-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e7cdc19438d9c6e368768e5e5a3a03af5ede6c758ce3f81c82ecf32db57aa5
products:
  - Salesforce Platform
---

# NamedCredentials Class

Create, refresh, get, delete, replace, and update credentials. Create and get external credentials. Create and get named credentials. Create, get, delete, and update external auth identity providers. Get the URL for the OAuth token flow for an external credential.

**note:** Managed packages can access only the named credentials and external credentials that are included in or created from the package’s Apex code. If a managed package tries to access non-packaged named credentials and external credentials that a Salesforce admin created in the org, an error occurs.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## NamedCredentials Methods

These methods are for `NamedCredentials`. All methods are static.

-   **[createCredential(requestBody)](#createcredentialrequestbody)**  


    Create a credential.

-   **[createCredential(requestBody, action)](#createcredentialrequestbody-action)**  


    Refresh an OAuth or AWS Roles Anywhere credential.

-   **[createExternalAuthIdentityProvider(requestBody)](#createexternalauthidentityproviderrequestbody)**  


    Create an external auth identity provider.

-   **[createExternalAuthIdentityProviderCredentials(fullName, requestBody)](#createexternalauthidentityprovidercredentialsfullname-requestbody)**  


    Create external auth identity provider credentials.

-   **[createExternalCredential(requestBody)](#createexternalcredentialrequestbody)**  


    Create an external credential.

-   **[createNamedCredential(requestBody)](#createnamedcredentialrequestbody)**  


    Create a named credential.

-   **[deleteCredential(externalCredential, principalName, principalType)](#deletecredentialexternalcredential-principalname-principaltype)**  


    Delete a credential.

-   **[deleteCredential(externalCredential, principalName, principalType, authenticationParameters)](#deletecredentialexternalcredential-principalname-principaltype-authenticationparameters)**  


    Delete a credential with authentication parameters.

-   **[deleteExternalAuthIdentityProvider(developerName)](#deleteexternalauthidentityproviderdevelopername)**  


    Delete an external auth identity provider.

-   **[deleteExternalCredential(developerName)](#deleteexternalcredentialdevelopername)**  


    Delete an external credential.

-   **[deleteNamedCredential(developerName)](#deletenamedcredentialdevelopername)**  


    Delete a named credential.

-   **[getCredential(externalCredential, principalName, principalType)](#getcredentialexternalcredential-principalname-principaltype)**  


    Get a credential.

-   **[getExternalAuthIdentityProvider(fullName)](#getexternalauthidentityproviderfullname)**  


    Get an external auth identity provider.

-   **[getExternalAuthIdentityProviderCredentials(fullName)](#getexternalauthidentityprovidercredentialsfullname)**  


    Get external auth identity provider credentials.

-   **[getExternalAuthIdentityProviders()](#getexternalauthidentityproviders)**  


    Get a list of external auth identity providers in the org.

-   **[getExternalCredential(developerName)](#getexternalcredentialdevelopername)**  


    Get an external credential, including the named credentials and principals associated with it and the type and status of each principal.

-   **[getExternalCredentials()](#getexternalcredentials)**  


    Get external credentials that the user can authenticate to.

-   **[getNamedCredential(developerName)](#getnamedcredentialdevelopername)**  


    Get a named credential.

-   **[getNamedCredentials()](#getnamedcredentials)**  


    Get a list of named credentials for the org.

-   **[getOAuthCredentialAuthUrl(requestBody)](#getoauthcredentialauthurlrequestbody)**  


    Get the URL for the OAuth token flow for an external credential.

-   **[patchCredential(requestBody)](#patchcredentialrequestbody)**  


    Update custom credentials.

-   **[updateCredential(requestBody)](#updatecredentialrequestbody)**  


    Replace a credential.

-   **[updateExternalAuthIdentityProvider(developerName, requestBody)](#updateexternalauthidentityproviderdevelopername-requestbody)**  


    Update an external auth identity provider.

-   **[updateExternalAuthIdentityProviderCredentials(fullName, requestBody)](#updateexternalauthidentityprovidercredentialsfullname-requestbody)**  


    Replace external auth identity provider credentials.

-   **[updateExternalCredential(developerName, requestBody)](#updateexternalcredentialdevelopername-requestbody)**  


    Update an external credential.

-   **[updateNamedCredential(developerName, requestBody)](#updatenamedcredentialdevelopername-requestbody)**  


    Update a named credential.


**See Also**  


-   [*Salesforce Help*: Named Credentials](https://help.salesforce.com/HTViewHelpDoc?id=named_credentials_about.htm)
-   [*Named Credentials Developer Guide*: Get Started with Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html)
-   [*Named Credentials Developer Guide*: Named Credential API Links](https://developer.salesforce.com/docs/platform/named-credentials/references/named-credentials-reference/nc-api-links.html)
-   [*Apex Developer Guide*: Invoking Callouts Using Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts.html)
-   [*Apex Developer Guide*: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.html)

### `createCredential(requestBody)`

Create a credential.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Credential createCredential(ConnectApi.CredentialInput requestBody)`



#### Parameters

- _requestBody_

    - : Type: [`ConnectApi.CredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-credential.md)

      A `ConnectApi.CredentialInput` class.

#### Return Value

Type: [`ConnectApi.Credential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-credential.md)

### `createCredential(requestBody, action)`

Refresh an OAuth or AWS Roles Anywhere credential.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Credential createCredential(ConnectApi.CredentialInput requestBody, ConnectApi.CreateCredentialAction action)`



#### Parameters

**_requestBody_**

Type: [`ConnectApi.CredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-credential.md)

A `ConnectApi.CredentialInput` class.

**_action_**

Type: [`ConnectApi.CreateCredentialAction`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicreatecredentialaction)

Action to take when creating the credential. Value is:

-   `Refresh`

#### Return Value

Type: [`ConnectApi.Credential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-credential.md)

### `createExternalAuthIdentityProvider(requestBody)`

Create an external auth identity provider.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalAuthIdentityProvider createExternalAuthIdentityProvider(ConnectApi.ExternalAuthIdentityProviderInput requestBody)`



#### Parameters

- _requestBody_

    - : Type: [`ConnectApi.ExternalAuthIdentityProviderInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-external-auth-identity-provider.md)

      A `ConnectApi.ExternalAuthIdentityProviderInput` input class.

#### Return Value

Type: [`ConnectApi.ExternalAuthIdentityProvider`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-auth-identity-provider.md)

### `createExternalAuthIdentityProviderCredentials(fullName, requestBody)`

Create external auth identity provider credentials.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalAuthIdentityProviderCredentials createExternalAuthIdentityProviderCredentials(String fullName, ConnectApi.ExternalAuthIdentityProviderCredentialsInput requestBody)`



#### Parameters

- _fullName_

    - : Type: String

      Full name of the external auth identity provider to create credentials for.

- _requestBody_

    - : Type: [`ConnectApi.ExternalAuthIdentityProviderCredentialsInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-external-auth-identity-provider-credentials.md)

      A `ConnectApi.ExternalAuthIdentityProviderCredentialsInput` input class

#### Return Value

Type: [`ConnectApi.ExternalAuthIdentityProviderCredentials`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-auth-identity-provider-credentials.md)

### `createExternalCredential(requestBody)`

Create an external credential.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalCredential createExternalCredential(ConnectApi.ExternalCredentialInput requestBody)`



#### Parameters

- _requestBody_

    - : Type: [`ConnectApi.ExternalCredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-external-credential.md)

      Input used to create or update an external credential.

#### Return Value

Type: [`ConnectApi.ExternalCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-credential.md)

### `createNamedCredential(requestBody)`

Create a named credential.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NamedCredential createNamedCredential(ConnectApi.NamedCredentialInput requestBody)`



#### Parameters

- _requestBody_

    - : Type: [`ConnectApi.NamedCredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-named-credential.md)

      Input used to create or update a named credential.

#### Return Value

Type: [`ConnectApi.NamedCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-named-credential.md)

### `deleteCredential(externalCredential, principalName, principalType)`

Delete a credential.

This method deletes the user external credentials that store the encrypted access tokens used for named credential callouts, not the external credential itself. You can delete an external credential only in the UI or by using REST API.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCredential(String externalCredential, String principalName, ConnectApi.CredentialPrincipalType principalType)`



#### Parameters

**_externalCredential_**

Type: String

Fully qualified developer name of the external credential.

**_principalName_**

Type: String

Name of the external credential named principal.

**_principalType_**

Type: [`ConnectApi.CredentialPrincipalType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)

Type of credential principal. Values are:

-   `AwsStsPrincipal`
-   `NamedPrincipal`
-   `PerUserPrincipal`

#### Return Value

Type: Void

### `deleteCredential(externalCredential, principalName, principalType, authenticationParameters)`

Delete a credential with authentication parameters.

This method deletes the user external credentials that store the encrypted access tokens used for named credential callouts, not the external credential itself. You can delete an external credential only in the UI or by using REST API.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCredential(String externalCredential, String principalName, ConnectApi.CredentialPrincipalType principalType, List<String> authenticationParameters)`



#### Parameters

**_externalCredential_**

Type: String

Fully qualified developer name of the external credential.

**_principalName_**

Type: String

Name of the external credential named principal.

**_principalType_**

Type: [`ConnectApi.CredentialPrincipalType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)

Type of credential principal. Values are:

-   `AwsStsPrincipal`
-   `NamedPrincipal`
-   `PerUserPrincipal`

**_authenticationParameters_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

List of authentication parameters only for custom protocols, for example `myApiKey,myApiSecret`. If unspecified, all credentials are deleted.

#### Return Value

Type: Void

### `deleteExternalAuthIdentityProvider(developerName)`

Delete an external auth identity provider.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static Void deleteExternalAuthIdentityProvider(String developerName)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the external auth identity provider.

#### Return Value

Type: Void

### `deleteExternalCredential(developerName)`

Delete an external credential.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static Void deleteExternalCredential(String developerName)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the external credential.

#### Return Value

Type: Void

### `deleteNamedCredential(developerName)`

Delete a named credential.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static Void deleteNamedCredential(String developerName)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the named credential.

#### Return Value

Type: Void

### `getCredential(externalCredential, principalName, principalType)`

Get a credential.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Credential getCredential(String externalCredential, String principalName, ConnectApi.CredentialPrincipalType principalType)`



#### Parameters

**_externalCredential_**

Type: String

Fully qualified developer name of the external credential.

**_principalName_**

Type: String

Name of the external credential named principal.

**_principalType_**

Type: [`ConnectApi.CredentialPrincipalType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicredentialprincipaltype)

Type of credential principal. Values are:

-   `AwsStsPrincipal`
-   `NamedPrincipal`
-   `PerUserPrincipal`

#### Return Value

Type: [`ConnectApi.Credential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-credential.md)

### `getExternalAuthIdentityProvider(fullName)`

Get an external auth identity provider.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalAuthIdentityProvider getExternalAuthIdentityProvider(String fullName)`



#### Parameters

- _fullName_

    - : Type: String

      Full name of the external auth identity provider.

#### Return Value

Type: [`ConnectApi.ExternalAuthIdentityProvider`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-auth-identity-provider.md)

### `getExternalAuthIdentityProviderCredentials(fullName)`

Get external auth identity provider credentials.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalAuthIdentityProviderCredentials getExternalAuthIdentityProviderCredentials(String fullName)`



#### Parameters

- _fullName_

    - : Type: String

      Full name of the external auth identity provider.

#### Return Value

Type: [`ConnectApi.ExternalAuthIdentityProviderCredentials`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-auth-identity-provider-credentials.md)

### `getExternalAuthIdentityProviders()`

Get a list of external auth identity providers in the org.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalAuthIdentityProviderList getExternalAuthIdentityProviders()`



#### Return Value

Type: [`ConnectApi.ExternalAuthIdentityProviderList`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-auth-identity-provider-list.md)

### `getExternalCredential(developerName)`

Get an external credential, including the named credentials and principals associated with it and the type and status of each principal.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalCredential getExternalCredential(String developerName)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the external credential.

#### Return Value

Type: [`ConnectApi.ExternalCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-credential.md)

### `getExternalCredentials()`

Get external credentials that the user can authenticate to.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalCredentialList getExternalCredentials()`



#### Return Value

Type: [`ConnectApi.ExternalCredentialList`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-credential-list.md)

### `getNamedCredential(developerName)`

Get a named credential.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NamedCredential getNamedCredential(String developerName)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the named credential.

#### Return Value

Type: [`ConnectApi.NamedCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-named-credential.md)

### `getNamedCredentials()`

Get a list of named credentials for the org.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NamedCredentialList getNamedCredentials()`



#### Return Value

Type: [`ConnectApi.NamedCredentialList`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-named-credential-list.md)

### `getOAuthCredentialAuthUrl(requestBody)`

Get the URL for the OAuth token flow for an external credential.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OAuthCredentialAuthUrl getOAuthCredentialAuthUrl(ConnectApi.OAuthCredentialAuthUrlInput requestBody)`



#### Parameters

- _requestBody_

    - : Type: [`ConnectApi.OAuthCredentialAuthUrlInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-o-auth-credential-auth-url.md)

      A `ConnectApi.OAuthCredentialAuthUrlInput` class indicating the OAuth authentication flow.

#### Return Value

Type: [`ConnectApi.OAuthCredentialAuthUrl`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-o-auth-credential-auth-url.md)

#### Usage

Accepts input parameters representing a specific external credential and, optionally, a named principal. Returns the URL a user must visit to begin the authentication flow, ultimately returning authentication tokens to Salesforce. Use this method as part of building a customized or branded user interface to help users initiate authentication.

#### Example


```apex
ConnectApi.OAuthCredentialAuthUrlInput input = new ConnectApi.OAuthCredentialAuthUrlInput();

input.externalCredential = 'MyExternalCredentialDeveloperName';
input.principalType = ConnectApi.CredentialPrincipalType.PerUserPrincipal;
input.principalName = 'MyPrincipal'; // Only required when principalType = NamedPrincipal

ConnectApi.OAuthCredentialAuthUrl output = ConnectApi.NamedCredentials.getOAuthCredentialAuthUrl(input);

String authenticationUrl = output.authenticationUrl; // Redirect users to this URL to authenticate in the browser

```

### `patchCredential(requestBody)`

Update custom credentials.

This method updates custom credentials. To replace a credential, use [`updateCredential(requestBody)`](#updatecredentialrequestbody).

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Credential patchCredential(ConnectApi.CredentialInput requestBody)`



#### Parameters

- _requestBody_

    - : Type: [`ConnectApi.CredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-credential.md)

      A `ConnectApi.CredentialInput` class. Only the custom credentials in the input class are updated.

#### Return Value

Type: [`ConnectApi.Credential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-credential.md)

### `updateCredential(requestBody)`

Replace a credential.

This method uses the `ConnectApi.CredentialInput` and the `ConnectApi.CredentialValueInput` input classes to replace a credential’s values. In the UI, these values appear as the credential’s authentication parameters. To update a credential, use [`patchCredential(requestBody)`](#patchcredentialrequestbody).

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Credential updateCredential(ConnectApi.CredentialInput requestBody)`



#### Parameters

- _requestBody_

    - : Type: [`ConnectApi.CredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-credential.md)

      A `ConnectApi.CredentialInput` class.

#### Return Value

Type: [`ConnectApi.Credential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-credential.md)

### `updateExternalAuthIdentityProvider(developerName, requestBody)`

Update an external auth identity provider.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalAuthIdentityProvider updateExternalAuthIdentityProvider(String developerName, ConnectApi.ExternalAuthIdentityProviderInput requestBody)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the external auth identity provider.

- _requestBody_

    - : Type: [`ConnectApi.ExternalAuthIdentityProviderInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-external-auth-identity-provider.md)

      Input used to create or update an external auth identity provider.

#### Return Value

Type: [`ConnectApi.ExternalAuthIdentityProvider`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-auth-identity-provider.md)

### `updateExternalAuthIdentityProviderCredentials(fullName, requestBody)`

Replace external auth identity provider credentials.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalAuthIdentityProviderCredentials updateExternalAuthIdentityProviderCredentials(String fullName, ConnectApi.ExternalAuthIdentityProviderCredentialsInput requestBody)`



#### Parameters

- _fullName_

    - : Type: String

      The external auth identity provider credentials to replace.

- _requestBody_

    - : Type: [`ConnectApi.ExternalAuthIdentityProviderCredentialsInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-external-auth-identity-provider-credentials.md)

      A `ConnectApi.ExternalAuthIdentityProviderCredentialsInput` input class.

#### Return Value

Type: [`ConnectApi.ExternalAuthIdentityProviderCredentials`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-auth-identity-provider-credentials.md)

### `updateExternalCredential(developerName, requestBody)`

Update an external credential.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ExternalCredential updateExternalCredential(String developerName, ConnectApi.ExternalCredentialInput requestBody)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the external credential.

- _requestBody_

    - : Type: [`ConnectApi.ExternalCredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-external-credential.md)

      Input used to create or update an external credential.

#### Return Value

Type: [`ConnectApi.ExternalCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-external-credential.md)

### `updateNamedCredential(developerName, requestBody)`

Update a named credential.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NamedCredential updateNamedCredential(String developerName, ConnectApi.NamedCredentialInput requestBody)`



#### Parameters

- _developerName_

    - : Type: String

      Fully qualified developer name of the named credential.

- _requestBody_

    - : Type: [`ConnectApi.NamedCredentialInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-named-credential.md)

      Input used to create or update a named credential.

#### Return Value

Type: [`ConnectApi.NamedCredential`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-named-credential.md)

