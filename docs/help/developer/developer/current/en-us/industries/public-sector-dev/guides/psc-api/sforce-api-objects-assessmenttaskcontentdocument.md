---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74b202506e9cce54597821e19a93caebc32ee9b7d1b140a62a18cf1c6b59016e
title: AssessmentTaskContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-assessmenttaskcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-assessmenttaskcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b85dbd23b6963b8549a27e97889b3d8c9b108fdb1d8433a41a326d022f35caff
products:
  - Public Sector
---

# AssessmentTaskContentDocument

Associate content documents to visits. This object is available in API version 47.0 and later.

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

- [AssessmentTaskContentDocumentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [AssessmentTaskContentDocumentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

