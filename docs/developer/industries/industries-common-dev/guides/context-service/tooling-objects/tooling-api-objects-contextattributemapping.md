---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 412e7f7aa501181e2d802f76dde47eb18a1c496f030be8410296ad578a4b71ea
title: ContextAttributeMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextattributemapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextattributemapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab49aa3c5655c033b0a1ef00c49e1bd9e7b6db9c5a381c4e03acfada82e8a428
products:
  - Industry Solutions
---

# ContextAttributeMapping

Represents the relationship between the attribute defined in the context and the values in the related objects. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextAttributeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context attribute record associated with this context attribute mapping.

  This field is a relationship field.

- **Relationship Name**: ContextAttribute
- **Relationship Type**: Lookup
- **Refers To**: ContextAttribute

### ContextInputAttributeName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Stores the name of input attribute.

### ContextNodeMappingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context node mapping record that's associated with the context attribute mapping.

  This field is a relationship field.

- **Relationship Name**: ContextNodeMapping
- **Relationship Type**: Lookup
- **Refers To**: ContextNodeMapping

### ManageableState

- **Type**: picklist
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

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent context attribute mapping that's used to derive the current context attribute mapping. This field is available in API version 60.0 and later.
