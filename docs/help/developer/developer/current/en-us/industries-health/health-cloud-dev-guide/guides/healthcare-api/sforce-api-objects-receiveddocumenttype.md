---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9d074f5321afb55d8402d67ee2950499cfcc2ff6a95288d0b1631cfba4dc392
title: ReceivedDocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-receiveddocumenttype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-receiveddocumenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfbe8ab9e513f7e6b2e0951173c6d9bf64b0e2c33995527a25b7509ddf66ae1a
products:
  - Life Sciences
---

# ReceivedDocumentType

Represents a junction object between Received Document and Document Type. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DocumentTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the document type for the document checklist item.

    This field is a relationship field.

-   **Relationship Name**: DocumentType
-   **Relationship Type**: Lookup
-   **Refers To**: DocumentType

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the received document type.

### PageNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Page number of the received document.

### ReceivedDocumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the received document for the received document type.

    This field is a relationship field.

-   **Relationship Name**: ReceivedDocument
-   **Relationship Type**: Lookup
-   **Refers To**: ReceivedDocument

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ReceivedDocumentTypeChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

