---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ffebf8a6645c6ed05c4349f41ddb638e744d598e59738f95ed878608177e4af
title: DeliveryTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-deliverytask.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-deliverytask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd5c06d2ded1224622556c017ed9c51a106dc64e17ca514dfb7f3979f40a7ec6
products:
  - Consumer Goods
---

# DeliveryTask

Represents information about shipments and orders to be delivered to a store in a visit. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the associated assessment task.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Description of the delivery task.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the delievry task.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this record.

### PlaceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Location to which delivery is to be made.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: User defined status of the delivery task.
-   **Possible values**:

    -   `Completed`
    -   `In Progress`
    -   `Not Started`

### StatusCategory

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Status of delivery task.
-   **Possible values**:

    -   `Completed`
    -   `InProgress`
    -   `NotStarted`

### VisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the visit associated with the delivery task

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[DeliveryTaskOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[DeliveryTaskShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.
-   **[DeliveryTaskFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed is available for the object.

