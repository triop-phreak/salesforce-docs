---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93dc0dedc040cdc39b4be4dfa6cc7a2ec4e0bd908ad9de20270e12e1ce7a5b16
title: BusinessProcessTypeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/decision-explainer/tooling-api-objects-businessprocesstypedef.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-businessprocesstypedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5b3fff60b6bc8304d77a1b41dd33387b909539e17a2cd8d55f030efee6048ae
products:
  - Industry Solutions
---

# BusinessProcessTypeDef

Represents a type of business process within an application domain. Available in API version 54.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ApplicationUsageType

- **Type**: string
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the application's domain that defines the business process type definition.
- **Default value**: `ExplainabilityService`
- **Possible values**:

  - `Explainability Service`

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the business process type definition.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique name of the business process type definition.

### Language

- **Type**: string
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the business process type definition.

### ManageableState

- **Type**: string
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The UI label of the business process type definition.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

