---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 197ccbf19ccb19731e8b20c7b3032e9cd9bd2ae13afa3272e5a9e7850e4dd99e
title: ReceivedDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-receiveddocument.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-receiveddocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 111553313f44b9aa3be003196f4d214367b5b1aeb1890fac81d579ca7395bd19
products:
  - Public Sector
---

# ReceivedDocument

Contains a request for an operation to be performed on a document, such as rotating, splitting, or text extraction.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Direction

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the org is receiving or sending the document.
-   **Possible values**:

    -   `INCOMING`—Incoming
    -   `OUTGOING`—Outgoing

### DocumentNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Unique document identification number.

### HasAutoOcrDisabled

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: Determines whether text is extracted from the document automatically. Default is False.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the document is being processed.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the received document.

### OcrStatus

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Current state of the text extraction process.

    Possible values are: Draft, Approved, In Approval, In Review, Obsolete, Superseded, Archived. Default is Draft.


### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns the `ReceivedDocument` record.

### Priority

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Determines the order in which the document is processed when it is part of a queue.
-   **Possible values**:

    -   `ONE`—1
    -   `THREE`—3
    -   `TWO`—2

### Source

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Origin of the incoming document. Can be used to specify processing priority.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Current stage of processing.
-   **Possible values**:

    -   `APPROVED`
    -   `ARCHIVED`
    -   `COMPLETED`
    -   `DRAFT`
    -   `IN_REVIEW`
    -   `NEEDS_REVIEW`
    -   `OBSOLETE`
    -   `PROCESSING`
    -   `SUPERSEDED`

### StatusReason

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Reason for the status when processing and transforming the document.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ReceivedDocumentChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 59.0)

    - : Change events are available for the object.

