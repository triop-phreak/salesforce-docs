---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78e02c61548336eb44bfd4143239fb883f9f054de9ed8bba0e678130d6935b25
title: ContextDefinitionReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextdefinitionreference.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextdefinitionreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa006f85f2bca643df7eebf34380428daa258a04f04453dfa212b75f6f119b7a
products:
  - Industry Solutions
---

# ContextDefinitionReference

Represents information about reference from one Context Definition to another Context Definition. This object is available in API version 60.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context definition record that's associated with the context definition reference.

  This field is a relationship field.

- **Relationship Name**: ContextDefinition
- **Relationship Type**: Master-detail
- **Refers To**: ContextDefinition

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent context definition that's used to derive the current context definition. This field is available in API version 60.0 and later.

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

### ReferenceContextDefinition

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the referred context definition.
