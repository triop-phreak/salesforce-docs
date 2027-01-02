---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4426b2fce61b086cece04ab074f3b3524e46cc84671a09968b31fc7210eafdfb
title: ExternalCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-externalcredential.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-externalcredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61affb6b97d0e5649d3c83ec07485b9e1885a954f746b9d3b97e9451894fc442
products:
  - Salesforce Platform
---

# ExternalCredential

Represents the details of how Salesforce authenticates to the external system.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

**note:** All credentials stored within this entity are encrypted under a framework that is consistent with other encryption frameworks on the platform. Salesforce encrypts your credentials by auto-creating org-specific keys. Credentials encrypted using the previous encryption scheme have been migrated to the new framework.

## Version

Introduced in API version 54.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AuthenticationProtocol

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required.

The authentication protocol that’s required to access the external system. Valid values are:

For connections to Amazon Web Services using Signature Version 4, use `AwsSv4`.

For connections using a direct token system, use `Jwt`. If using an intermediary authorization provider to process JWTs and return access tokens, use `JwtExchange`.

For Simple URL data sources, select `NoAuthentication`.

For connections using a static username and password, use `Basic`.

For cloud-based Files Connect external systems, select `Oauth`. For on-premises systems, select `Password`.
- **Possible values:**
  - **NoAuthentication** — No Authentication — Reserved for future use
  - **Oauth** — OAuth 2.0
  - **Password** — Password Authentication — Reserved for future use
  - **AwsSv4** — AWS Signature Version 4
  - **Jwt** — JWT — Reserved for future use
  - **JwtExchange** — JWT Token Exchange — Reserved for future use
  - **Custom** — Custom — User-created authentication. Specify the permission set, sequence number, and authentication parameters. Each authentication parameter requires a name and value.
  - **Basic** — Basic Authentication — Authentication using a static username and password

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A human-readable description of this external credential parameter.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name for the external credential object.

The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 54.0
- **Description:** The full name of `ExternalCredential` in Metadata API. The full name can include a namespace prefix.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the external credential.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The main label for the external credential. In the UI, this field is **Label**.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 54.0
- **Description:** The external credential’s metadata.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

## ExternalCredentialParameter

Represents the parameters that configure an external credential. External credential parameters are used to configure external credential callouts through a combination of the type, name, and value/lookup fields. Available in API version 56.0 and later.

These parameters are used internally to provide a flexible architecture and are exposed here for packaging reasons.

| Field | Description |
| --- | --- |
| `AuthProvider` | - **Type**: string - **Description**: Reference to an authentication provider that the `AuthProvider` component represents, which defines the service that provides the login process and approves access to the external system. |
| `Certificate` | - **Type**: string - **Description**: If the value of the `ParameterType` field is `SigningCertificate`, then this field references the certificate. |
| `Description` | - **Type**: string - **Description**: A human-readable description of this external credential parameter. |
| `ExtlAuthIdentityProvider` | - **Field Type**: string - **Description**: Reference to an external authentication identity provider that the `ExternalAuthIdentityProvider` component represents. The `ExternalAuthIdentityProvider` defines the service that provides the login process and approves access to the external system. To simplify the configuration process for the authentication providers used by your named credentials, use an `ExternalAuthIdentityProvider` instead of an `AuthProvider`. Link the external auth identity provider to an external credential. |
| `ParameterGroup` | - **Type**: string - **Description**: Groups a parameter along with its respective principal. For example, with dynamic scopes the user can apply a scope `AuthParameter` only when authenticated against a specific principal with a matching `ParameterGroup` value. If a value for `ParameterGroup` isn’t provided, `ParameterGroup` defaults to the `ParameterName` value for PER_USER and NAMED_PRINCIPAL. For all other parameters `ParameterGroup` defaults to DEFAULT_GROUP. |
| `ParameterName` | - **Type**: string - **Description**: Required. The name of the external credential parameter. |
| `ParameterType` | - **Type**: ExternalCredentialParamType (enumeration of type string) - **Description**: Required. The type of external credential parameter. The value of this field drives the behavior of the parameter. Valid values are: <ul><li>`AdditionalRefreshStatusCode`: Allows the user to specify 4`xx`, 6`xx`, 7`xx`, 8`xx`, and 9`xx` HTTP status codes that trigger Salesforce to refresh expired or invalid access tokens, in addition to the standard `401` HTTP status code response.</li><li>`AuthHeader`: Allows the user to specify custom authentication headers to be added to the callout at run time. When using `AuthHeader`, the `ParameterName` field must be the header name as a string, and `ParameterValue` must be a formula of a header value that is evaluated at run time.` SequenceNumber` determines the order in which headers are sent out in the callout. Headers with lower numbers are sent out first.</li><li>`AuthParameter`: Allows the user to add additional authentication settings. `ParameterName` defines the parameter to set. For example, `AwsRegion` sets the AWS Region parameter to apply for an AWS Signature V4 authentication protocol and` ParameterValue` is the value for the AWS Region.</li><li>`AuthProtocolVariant`: Used to specify a variant of an authentication protocol. For example, `Aws Sts` as a variant when the `ParameterName` is `AwsSv4` and the `ParameterValue` is `AwsSv4_STS`.</li><li>`AuthProvider`: Specifies that this parameter configures an authentication provider referenced by the `AuthProvider` field.</li><li>`AuthProviderUrl`: Specifies the authentication endpoint URL. For example, if the authentication type is OAuth with JWT Bearer Flow, then `ParameterValue` is an authentication token endpoint.</li><li>`AuthProviderUrlQueryParameter`: Allows the user to specify custom query parameters to be added to the callout to the authentication provider at run time. Currently, supported only for AWS Signature V4 with STS. The allowed `AuthProviderUrlQueryParameter` values are `AwsExternalId` and `AwsDuration`, used with AWS STS.</li><li>`AwsStsPrincipal`: Configures AWS Signature V4 along with STS. `ParameterName` is `AwsStsPrincipal` and `ParameterValue` isn’t specified.</li><li>`CreatedByNamespace`: Reserved for internal use.</li><li>`CustomPrincipal`: Reserved for internal use.</li><li>`ExternalAuthIdentityProvider`: Specifies that this parameter configures an authentication provider referenced by the `ExtlAuthIdentityProvider` field.</li><li>`GlobalNamedPrincipal`: Reserved for internal use.</li><li>`JwtBodyClaim`: Specifies a JWT (JSON Web Token) body claim, where `ParameterName` is the key and `ParameterValue` is the value. For example, the parameter name for a JWT audience is `aud`.</li><li>`JwtHeaderClaim`: Specifies a JWT header claim, where `ParameterName` is the key and `ParameterValue` is the value. For example, the parameter name for a JWT key identifier is `kid`.</li><li>`ManagedByComponent`: Reserved for internal use.</li><li>`ManagedByFeature`: Reserved for internal use.</li><li>`NamedPrincipal`: Specifies that the parameter uses the same set of user credentials for all users who access the external system.</li><li>`PerUserPrincipal`: Provides access control at the individual user level.</li><li>`PrincipalIdentityAlias`: Reserved for internal use.</li><li>`SfHttpRequestExtensionName`: Reserved for internal use.</li><li>`SigningCertificate`: Specifies the certificate used for an authentication signature. Use the `Certificate` field to specify the certificate name. Used for OAuth with JWT Bearer Flow and AwsSv4 STS with RolesAnywhere authentication.</li><li>`SystemUserPrincipal`: Reserved for internal use.</li></ul> |
| `ParameterValue` | - **Type**: string - **Description**: If the `ParameterType` field describes a literal value then the literal value is stored in this field. |
| `Principal` | - **Type**: string - **Description**: If the value of the `ParameterType` field is either `NamedPrincipal` or `PerUserPrincipal`, this field points to a permission set. That value then determines the set of users that are allowed to use credentials provided by the credential provider. The value of the `ParameterName` field specifies the name of this principal. **First available in API version 56.0, this field is removed in API version 58.0 and later.** |
| `SequenceNumber` | - **Type**: int - **Description**: Specifies the order of principals to apply when a user participates in more than one principal. For example, a user could be part of multiple permission sets that are applicable for a credential provider. Priority is from lower to higher numbers. You can set this field only when `ParameterType` is `NamedPrincipal`. |

