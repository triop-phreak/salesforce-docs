---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88a3a9d3a5a93466b4ab07e81b2989765fc74a3b8a1fcba9116595c41b34f058
title: AssessmentTaskContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-assessmenttaskcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-assessmenttaskcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2f12b7ead2a6f7f8d1e57803c5c22b7b7ed4a68a61142e1eaceb7b4705c9ec8
products:
  - Consumer Goods
---

# AssessmentTaskContentDocument

Associate content documents to visits, tasks, promotions, or planograms. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AssessmentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the assessment task.

### ContentContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the attachment or file used as the content document for a custom object that is associated with a task. The IDs are validated against ActionPlanTemplateType.

### ContentDocumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the attachment or file used as the content document.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identifier of the content document.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[AssessmentTaskContentDocumentHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

