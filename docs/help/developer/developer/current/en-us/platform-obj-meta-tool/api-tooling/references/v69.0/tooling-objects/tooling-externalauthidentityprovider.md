---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 983141bafd21c20ff89710b41a2dfb15b3e441c7f02c4165209dcbe5e0a67442
title: ExternalAuthIdentityProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-externalauthidentityprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-externalauthidentityprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2700c75eb4303f686baa7d23255bdd27673190472ef19fc77f4030acae76992b
products:
  - Salesforce Platform
---

# ExternalAuthIdentityProvider

Represents an external authentication (auth) identity provider. An external auth identity provider links to an external credential and obtains OAuth tokens for outbound callouts to external systems.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- Only users with the Customize Application permission or the Manage Named Credentials permission can access this object.

## Fields

### AuthenticationFlow

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Authentication flow to get tokens to call protected APIs.
- **Possible values:**
  - **AuthorizationCode** — AuthorizationCode
  - **ClientCredentials** — ClientCredentials
  - **SalesforceDefined** — SalesforceDefined

### AuthenticationProtocol

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The authentication protocol that’s required to access the external system.
- **Possible values:**
  - **OAuth** — OAuth
  - **SalesforceDefined** — SalesforceDefined

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A human-readable description of the external auth identity provider parameter.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique internal name for the named credential used in the API.

This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Description:** The full name of the associated type in Tooling API. The full name can include a namespace prefix. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the external auth identity provider.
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
- **Description:** Label for the `external auth identity provider`. In the UI, this field is **Label**.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** Provides access to the associated metadata type and related fields in Tooling API.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

## ExternalAuthIdentityProviderParameter

Represents the parameters that configure an external auth identity provider.

| Field | Details |
| --- | --- |
| `Description` | - **Type**: string - **Properties**: Filter, Group, Nillable, Sort - **Description**: A human-readable description of the external auth identity provider parameter. |
| `ManageableState` | - **Type**: ManageableState enumerated list - **Properties**: Filter, Group, Nillable, Restricted picklist, Sort - **Description**: Indicates the manageable state of the specified component that is contained in a package: <ul><li>`beta`</li><li>`deleted`</li><li>`deprecated`</li><li>`deprecatedEditable`</li><li>`installed`</li><li>`installedEditable`</li><li>`released`</li><li>`unmanaged`</li></ul> |
| `ParameterName` | - **Type**: string - **Properties**: Filter, Group, Sort - **Description**: The name of the external auth identity provider parameter. |
| `ParameterType` | - **Type**: picklist - **Properties**: Filter, Group, Restricted picklist, Sort - **Description**: The type of external auth identity provider parameter. The value of this field drives the behavior of the parameter. Possible values are: <ul><li>`AuthorizeRequestQueryParameter`</li><li>`AuthorizeUrl`</li><li>`ClientAuthentication`</li><li>`CreatedByNamespace`</li><li>`IdentityProviderOptions`</li><li>`ManagedByComponent`</li><li>`ManagedByFeature`</li><li>`RefreshRequestBodyParameter`</li><li>`RefreshRequestHttpHeader`</li><li>`RefreshRequestQueryParameter`</li><li>`StandardExternalIdentityProvider`</li><li>`TokenRequestBodyParameter`</li><li>`TokenRequestHttpHeader`</li><li>`TokenRequestQueryParameter`</li><li>`TokenUrl`</li><li>`UserInfoUrl`</li></ul> |
| `ParameterValue` | - **Type**: textarea - **Properties**: Nillable - **Description**: If the `parameterType` field describes a literal value then the literal value is stored in this field. |
| `SequenceNumber` | - **Type**: int - **Properties**: Filter, Group, Nillable, Sort - **Description**: Specifies the order of parameters to apply when an external auth identity provider has more than one parameter. Priority is from lower to higher numbers (for example, 1 is the highest priority). |

