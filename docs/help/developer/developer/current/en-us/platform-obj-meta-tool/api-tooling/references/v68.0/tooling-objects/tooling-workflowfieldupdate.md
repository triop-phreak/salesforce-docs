---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5af6c89f7bb561814186e9de899d1efdb5c7c00c0c75dfced69d11bcae6154c
title: WorkflowFieldUpdate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-workflowfieldupdate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-workflowfieldupdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37bd9180b19b1c6cd8e3e82198b935623db9d73b09227f9edcf3f2ff6537699b
products:
  - Salesforce Platform
---
# WorkflowFieldUpdate

Represents a workflow field update.

## Version

Introduced in API version 32.0.

## Supported SOAP API Calls

`create()`, `delete()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `PATCH`, `POST`

## Fields

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the entity containing the workflow field update.

### FieldDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the field for the workflow field update.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The full name of the associated metadata object in Metadata API.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### LiteralValue

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the update uses a literal value, this is that value.

### LookupValueId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the update looks up a value, this lookup value is referenced.

### ManageableState

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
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

### Metadata

- **Type:** WorkflowFieldUpdate
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The workflow field update metadata.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the workflow field update.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace of the package containing the workflow field update object.

### SourceTableEnumOrId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The enum (for example, Account) or ID of the object this workflow field update is on.

