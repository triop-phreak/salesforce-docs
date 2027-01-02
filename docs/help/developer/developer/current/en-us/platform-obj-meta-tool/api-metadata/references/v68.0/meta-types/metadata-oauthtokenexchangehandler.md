---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b14d00f92b6807d93fb6d0e1ffbd282ebf9b1dcb3965f85e934f81f2da7610d
title: OauthTokenExchangeHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-oauthtokenexchangehandler.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-oauthtokenexchangehandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e983f74dc1a801db00adf8419256dbc3806ab358677f479b158b51c4a3e8b792
products:
  - Salesforce Platform
---
# OauthTokenExchangeHandler

Represents a token exchange handler. The token exchange handler also consists of an Apex class. During the OAuth 2.0 token exchange flow, the token exchange handler is used to validate tokens from an external identity provider and to map users to Salesforce.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OauthTokenExchangeHandler components have the suffix `.oauthtokenexchangehandler` and are stored in the `oauthtokenexchangehandlers` folder.

## Version

Introduced in API version 60.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. A description for your token exchange handler.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name for the handler.

### enablements

- **Type:** [OauthTokenExchHandlerApp[]](#oauthtokenexchhandlerapp-type)
- **Required:** No
- **Description:** The enablement settings for the token exchange handler, including the execution user who runs the Apex class, the connected apps or external client apps for which it’s enabled, and whether or not it’s the default handler.

### isAccessTokenSupported

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the handler supports OAuth 2.0 access tokens from the identity provider, including opaque access tokens and JSON Web Token (JWT)-based access tokens.

### isContactCreationAllowed

- **Type:** boolean
- **Required:** Yes
- **Description:** For internal use only.

### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the handler is enabled. To complete enablement, add an `enablements` field that specifies the enablement settings.

### isIdTokenSupported

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the handler supports OpenID Connect ID tokens from the identity provider.

### isJwtSupported

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the handler supports tokens from the identity provider that are in JWT format, such as JWT-based access tokens.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the handler can be linked to or referenced by components created in a subscriber org. See [Protected Components in Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/packaging_protected_components.htm).

### isRefreshTokenSupported

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the handler supports OAuth 2.0 refresh tokens from the identity provider.

### isSaml2Supported

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the handler supports SAML 2.0 assertions from the identity provider.

### isUserCreationAllowed

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the handler can set up new users. During the token exchange flow, the Apex handler maps users from the identity provider to Salesforce. If the `isUserCreationAllowed` field is `true`, the `canCreateUser` boolean in the `getUserForTokenSubject` method is `true`, and the user doesn’t exist in Salesforce, the handler sets up a new User object, which Salesforce automatically inserts to finish creating the user.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the token exchange handler record.

### tokenHandlerApex

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Apex class associated with the token exchange handler. The class contains methods to validate the token and map users to Salesforce. It must extend the `Oauth2TokenExchangeHandler` Apex class.

## OauthTokenExchHandlerApp Type

Represents the settings for a specific Salesforce connected app or external client app that’s enabled for the token exchange handler. A handler can be enabled for multiple apps.

### Fields

#### apexExecutionUser

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user who runs the Apex token exchange handler. We recommend that you use an integration user.

#### connectedApp

- **Type:** string
- **Required:** No
- **Description:** The API name of the connected app that’s being used to integrate with Salesforce.

#### externalClientApp

- **Type:** string
- **Required:** No
- **Description:** The API name of the external client app that’s being used to integrate with Salesforce.

#### isDefault

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the token exchange handler is the default handler for this app. During the token exchange flow, in the token request, you can optionally include a `token_handler` parameter with the name of a specific handler’s Apex class. If you don’t include this parameter, Salesforce defaults to the default handler.

## Declarative Metadata Sample Definition

The following is an example of an OauthTokenExchangeHandler component.

```
<?xml version="1.0" encoding="UTF-8"?>
<OauthTokenExchangeHandler xmlns="http://soap.sforce.com/2006/04/metadata">
    <developerName>MyTokenExchangeHandler</developerName>
    <description>My token exchange handler</description>
    <isAccessTokenSupported>true</isAccessTokenSupported>
    <isEnabled>true</isEnabled>
    <isIdTokenSupported>false</isIdTokenSupported>
    <isJwtSupported>true</isJwtSupported>
    <isProtected>false</isProtected>
    <isRefreshTokenSupported>false</isRefreshTokenSupported>
    <isSaml2Supported>false</isSaml2Supported>
    <isUserCreationAllowed>true</isUserCreationAllowed>
    <masterLabel>MyTokenExchangeHandler</masterLabel>
    <tokenHandlerApex>MyOauthTokenExchangeHandler</tokenHandlerApex>
    <enablements>
        <apexExecutionUser>integrationuser@mycompany.com</apexExecutionUser>
        <connectedApp>TokenExchangeApp1</conectedApp>
        <isDefault>true</isDefault>
    </enablements>
</OauthTokenExchangeHandler>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>OauthTokenExchangeHandler</name>
    </types>
    <version>60.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

