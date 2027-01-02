---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00413c5db4b6c01f116995562dbe3fc76bac55c82b806390f726d559358f8ccf
title: DocClauseSetAsmtQstn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-docclausesetasmtqstn.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-docclausesetasmtqstn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4184206d611f2f342f06d4432e3fa9ec0a137c0e964ae30aa42340b44b252b4d
products:
  - Net Zero
---

# DocClauseSetAsmtQstn

Represents a junction between a document clause set and an assessment question. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentQuestionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The assessment question associated with the record. This field is a relationship field.
-   **Relationship Name**: AssessmentQuestion
-   **Refers To**: AssessmentQuestion

### DocumentClauseSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The document clause set associated with the record. This field is a relationship field.
-   **Relationship Name**: DocumentClauseSet
-   **Relationship Type**: Master-detail
-   **Refers To**: DocumentClauseSet (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocClauseSetAsmtQstnHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

