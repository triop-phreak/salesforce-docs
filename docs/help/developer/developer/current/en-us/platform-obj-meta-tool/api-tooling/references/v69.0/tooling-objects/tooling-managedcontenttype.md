---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8ac57ee2e5cfdb22ca31e20f16f7ff10249edaefb5b6440d68323a20dc8434d
title: ManagedContentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-managedcontenttype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-managedcontenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01265a02c3660c92af1fde56680b7efd627e8d5ae9f7fe5ea3bfcc3eee992994
products:
  - Salesforce Platform
---

# ManagedContentType

Represents standard and custom content types created for use with your org.

## Version

Introduced in API version 47.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

**note:** You can delete a content type only if no content has been created based on that content type.

## Fields

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Describes the custom content type defined in this ManagedContentType declaration.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Unique name for the custom content type. For example: `OurSpecialContent_c`

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 47.0
- **Description:** The full name of the content type in Metadata API.

A unique name for the content type that contains only underscores and alphanumeric characters. The name must be unique across the org, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the content type.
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
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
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
- **Description:** Declares the name of the content type as it appears in the UI.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 47.0
- **Description:** The content type definition’s metadata object, containing information about which version is active and the content type definition’s description.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation.
The namespace prefix can have one of the following values:
- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

## ManagedContentType

| Field | Details |
| --- | --- |
| `Description` | - **Type**: textarea - **Properties**: Filter, Group, Nillable, Sort - **Description**: Describes the custom content type defined in this ManagedContentType declaration. |
| `DeveloperName` | - **Type**: string - **Properties**: Filter, Group, Sort - **Description**: Unique name for the custom content type. For example: `OurSpecialContent_c` |
| `FullName` | - **Type**: string - **Properties**: Create, Group, Nillable - **Description**: The full name of the content type in Metadata API. A unique name for the content type that contains only underscores and alphanumeric characters. The name must be unique across the org, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance. |
| `Language` | - **Type**: picklist - **Properties**: Defaulted on create, Group, Nillable, Restricted picklist, Sort - **Description**: The language of the content type. |
| `MasterLabel` | - **Type**: string - **Properties**: Filter, Group, Sort - **Description**: Declares the name of the content type as it appears in the UI. |
| `Metadata` | - **Type**: mns: ManagedContentType - **Description**: The content type definition’s metadata object, containing information about which version is active and the content type definition’s description. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance. |

