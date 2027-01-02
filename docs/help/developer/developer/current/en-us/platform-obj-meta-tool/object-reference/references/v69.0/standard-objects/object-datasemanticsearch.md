---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d90ca0ff37b6f355384784fc3ef5c09f99fadc54a38da28ee1a1ad74d4683a67
title: DataSemanticSearch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datasemanticsearch.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datasemanticsearch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ad38455799afe1b4736b7dae6eaf8a403993837a98dffa3c0c33dcb4db7ca85
products:
  - Salesforce Platform
---

# DataSemanticSearch

Represents a Data 360 search index object.

This object stores Data 360 search index details such as the search index name, search type, and the data model object (DMO) for the index.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AttachmentDmo

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A data model object (DMO) that stores metadata and file paths for attachments linked to Salesforce objects in Data 360. It helps manage and reference files associated with Salesforce objects.

### ChunkDmo

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A chunk data model object (CDMO) that stores chunked content for each field from a chunked object.

### CreationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### DataSemanticSearchDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** DataSemanticSearchDef
- **Relationship type:** relationship
- **Refers to:** DataSemanticSearchDef

### DataSpaceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique, system-generated identifier that represents a specific data space.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### IndexRefreshedOn

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the search index was refreshed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the search index.

### PrimaryDmo

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The data model object (DMO) that the index is built on.

### ProblemRecordDmo

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### RuntimeStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The current search index status.
- **Possible values:**
  - **ABORTED** — ABORTED
  - **FAILED** — FAILED
  - **FILE_COPY_COMPLETED** — FILE_COPY_COMPLETED
  - **FILE_COPY_INITIATED** — FILE_COPY_INITIATED
  - **FILE_COPY_IN_PROGRESS** — FILE_COPY_IN_PROGRESS
  - **IN_PROGRESS** — IN_PROGRESS
  - **NOT_STARTED** — NOT_STARTED
  - **PENDING** — PENDING
  - **READY** — READY
  - **SUBMITTED** — SUBMITTED
  - **SUCCESS** — SUCCESS

### SearchType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of search.
- **Possible values:**
  - **HYBRID** — HYBRID
  - **VECTOR** — VECTOR

### SemanticSearchApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The search API name.

### SharingStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### VectorDmo

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The vector DMO for this search index.

## Usage

This object is used with Data 360 Search Index Connect API.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DataSemanticSearchFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DataSemanticSearchHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

