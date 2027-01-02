---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e397dc260e8bf9d90cbef890701b277a033ef17b655e536f767347f16f7aae9
title: ContextDefinitionSync
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextdefinitionsync.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextdefinitionsync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21324fdca55d07c6050b0ea6059752cc04a4739d61d5df2fc5ddd42e9bc28aeb
products:
  - Industry Solutions
---

# ContextDefinitionSync

Stores information for the sync operation of the custom definition with the standard definition. This object is available in API version 62.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextDefinitionName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The context definition the sync is running for.

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the synchronization ends.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the context definition sync record. This is a default field created for a platform entity.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner who created the record. This field is a polymorphic relationship field.
- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time when the synchronization starts.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the sync operation.
- **Possible values**:

  - `failed`
  - `in_progress`
  - `success`

### SynchronizationInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The details of the context definition synchronization.
