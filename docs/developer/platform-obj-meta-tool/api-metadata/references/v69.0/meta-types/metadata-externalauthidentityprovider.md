---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa4ac50d074dccd5d442525efc1bc030beb7305cae2ffd3aac28baf5b8972933
title: ExternalAuthIdentityProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externalauthidentityprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalauthidentityprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f94cff711a0ad687d1089a35a5a79c112e0bd6c70e249f0e4eba2d9e00c71a8
products:
  - Salesforce Platform
---

# ExternalAuthIdentityProvider

Represents an external authentication (auth) identity provider. An external auth identity provider links to an external credential and obtains OAuth tokens for outbound callouts to external systems.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExternalAuthIdentityProvider components have the suffix `.externalAuthIdentityProvider` and are stored in the `externalAuthIdentityProviders` folder.

## Version

Introduced in API version 62.0.

## Special Access Rules

Only users with the Customize Application permission or the Manage Named Credentials permission can access this type.

## Fields

### authenticationFlow

- **Type:** IdentityProviderAuthFlow (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Authentication flow to get tokens to call protected APIs. Values are:
- **Possible values:**
  - **AuthorizationCode**
  - **ClientCredentials**
  - **SalesforceDefined**

### authenticationProtocol

- **Type:** IdentityProviderAuthProtocol (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The authentication protocol that’s required to access the external system. Values are:
- **Possible values:**
  - **OAuth**
  - **SalesforceDefined**

### description

- **Type:** string
- **Required:** No
- **Description:** A meaningful description of the external auth identity provider.

### externalAuthIdentityProviderParameters

- **Type:** [ExternalAuthIdentityProviderParameter[]](#externalauthidentityproviderparameter-type)
- **Required:** No
- **Description:** One or more sets of parameters that further configure the external auth identity provider.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the external auth identity provider.

## ExternalAuthIdentityProviderParameter Type

Represents the parameters that configure an external auth identity provider.

These parameters are used internally to provide a flexible architecture and are exposed here for packaging reasons.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A human-readable description of this external auth identity provider parameter.

#### parameterName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the external auth identity provider parameter.

#### parameterType

- **Type:** ExtlIdentityProviderParmType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of external auth identity provider parameter. The value of this field drives the behavior of the parameter. Values are:
- **Possible values:**
  - **AuthorizeRequestQueryParameter**
  - **AuthorizeUrl**
  - **ClientAuthentication**
  - **CreatedByNamespace**
  - **IdentityProviderOptions**
  - **ManagedByComponent**
  - **ManagedByFeature**
  - **RefreshRequestBodyParameter**
  - **RefreshRequestHttpHeader**
  - **RefreshRequestQueryParameter**
  - **StandardExternalIdentityProvider**
  - **TokenRequestBodyParameter**
  - **TokenRequestHttpHeader**
  - **TokenRequestQueryParameter**
  - **TokenUrl**
  - **UserInfoUrl**

#### parameterValue

- **Type:** string
- **Required:** No
- **Description:** If the `parameterType` field describes a literal value, then this field stores the literal value.

#### sequenceNumber

- **Type:** int
- **Required:** No
- **Description:** Specifies the order of parameters to apply when an external auth identity provider has more than one parameter. Priority is from lower to higher numbers (for example, 1 is the highest priority).

## Declarative Metadata Sample Definition

The following is an example of an ExternalAuthIdentityProvider component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExternalAuthIdentityProvider xmlns="http://soap.sforce.com/2006/04/metadata">
    <authenticationFlow>AuthorizationCode</authenticationFlow>
    <authenticationProtocol>OAuth</authenticationProtocol>
    <description>OAuth Browser flow for connected app</description>
    <externalAuthIdentityProviderParameter>
        <parameterName>TokenUrl</parameterName>
        <parameterType>TokenUrl</parameterType>
        <parameterValue>https://localhost:6101/services/oauth2/token</parameterValue>
        <sequenceNumber>1</sequenceNumber>
    </externalAuthIdentityProviderParameter>
    <externalAuthIdentityProviderParameter>
        <parameterName>AuthorizeUrl</parameterName>
        <parameterType>AuthorizeUrl</parameterType>
        <parameterValue>https://localhost:6101/services/oauth2/authorize</parameterValue>
        <sequenceNumber>2</sequenceNumber>
    </externalAuthIdentityProviderParameter>
    <label>exampleExtlIdp</label>
</ExternalAuthIdentityProvider>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExternalAuthIdentityProvider</name>
    </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

