---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8acb8f5e8be62304c9e8c572b5c19cc14804db0741352aa367b6f555a9426eee
title: ProductServiceCampaignItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productservicecampaignitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productservicecampaignitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceed907958bd1f6ae5f127ed6e8c56cb3bcb3f23e6d3c2d1de03d1edc97a7356
products:
  - Manufacturing
---

# ProductServiceCampaignItem

Represents an item, such as an asset or a serialized product, that’s included in a product service campaign. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The actionable list member that’s associated with an asset in a product service campaign.

    This field is a relationship field.

-   **Relationship Name**: ActionableListMember
-   **Relationship Type**: Lookup
-   **Refers To**: ActionableListMember

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The asset associated with the product service campaign item.

    This field is a relationship field.

-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### GeneratedTargetRecordType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the type of the target records that are generated for the product service campaign item.
-   **Default value**: `None`
-   **Possible values**:

    -   `None`
    -   `WorkOrder`—Work Order

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with the product service campaign item.

    This field is a relationship field.

-   **Relationship Name**: Product2
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductServiceCampaignId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign that includes the product service campaign item.

    This field is a relationship field.

-   **Relationship Name**: ProductServiceCampaign
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductServiceCampaign (the master object)

### ProductServiceCampaignItemNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The unique identifier of the product service campaign item.

### SerializedProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The serialized product associated with the product service campaign item.

    This field is a relationship field.

-   **Relationship Name**: SerializedProduct
-   **Relationship Type**: Lookup
-   **Refers To**: SerializedProduct

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The status of the product service campaign item.

### StatusCategory

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The category for a status value.
-   **Default value**: `None`
-   **Possible values**:

    -   `Canceled`
    -   `CannotComplete`—Cannot Complete
    -   `Closed`
    -   `Completed`
    -   `InProgress`—In Progress
    -   `New`
    -   `None`
    -   `OnHold`—On Hold

