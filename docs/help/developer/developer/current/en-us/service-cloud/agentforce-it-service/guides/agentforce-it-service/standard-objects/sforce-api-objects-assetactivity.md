---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea3b94873c5f6f25f0f6254ef78f38376df936923b3bd32cbb4dd8a93fdc549f
title: AssetActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-assetactivity.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-assetactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 565286b1eb0014f5354f41fe3f5e479775130c7b62ad3fd1c66618d27ffbe2b7
products:
  - Agentforce IT Service
---

# AssetActivity

Represents an activity that changes an asset's status, location, or ownership. This object is available in API version 67.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ActivitySubtype

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The specific type or phase of the activity, such as Assignment Initiated or Reclaim Completed.

### ActivityTimestamp

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: The date and time when the activity occurred.

### ActivityType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The type of activity performed on the asset.

### AssetId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The asset associated with the activity. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Relationship Type**: Master-detail
-   **Refers To**: [Asset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm) (the master object)

### Description

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Details about the activity performed on the asset, such as shipment delivery or assignment.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date the product is expected to be picked up.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product request was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the asset.

### RelatedRecordId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date when the product request was last viewed. This field is a polymorphic relationship field.
-   **Relationship Name**: RelatedRecord
-   **Refers To**: DisposalOrderLineItem, FulfillmentOrderLineItem, ProductTransfer, ReturnOrderLineItem

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The state of the asset activity.
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `Created`

