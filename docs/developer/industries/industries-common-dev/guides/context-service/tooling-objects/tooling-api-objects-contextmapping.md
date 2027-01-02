---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21281bbb70c279c2edaa31519dce80ead49611a7262bc916b1245e113934b546
title: ContextMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextmapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55dd1cfea4974cd862a9f948396806a5c196dcb73bcc49b01ee80e3a8b7eaf1e
products:
  - Industry Solutions
---

# ContextMapping

Represents the mapping of both attributes and nodes to related objects. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextDefinitionVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context definition version record that's associated with the context mapping.

  This field is a relationship field.

- **Relationship Name**: ContextDefinitionVersion
- **Relationship Type**: Lookup
- **Refers To**: ContextDefinitionVersion

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the context mapping.

### IsDefault

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the mapping for a context definition version is default (true) or not (false).
- **Default value**: `false`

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

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the context mapping.

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent mapping that's used to derive the current mapping. This field is available in API version 60.0 and later.
