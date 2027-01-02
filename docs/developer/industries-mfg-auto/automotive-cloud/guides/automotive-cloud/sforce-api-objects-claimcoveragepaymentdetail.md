---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51278f61aecb3a68ad719a0874fbc071d923c653598ef02d0a7852ba148bbe7c
title: ClaimCoveragePaymentDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-claimcoveragepaymentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-claimcoveragepaymentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2a8bda5e44a4a8c2336b153c27cfe163647fd90107b4776dfd99f0bf60855c1
products:
  - Automotive
---

# ClaimCoveragePaymentDetail

Represents the claim coverage amount that must be paid to a claimant for a part replaced or replaced or a labor service performed to rectify a causal part in a defective asset. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Warranty Lifecycle Management must be enabled.

## Fields

### `ActualExpense`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual expense of the part replacement or labor service.

### `AdjustedAmount`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount the manufacturer intends to pay to the claimant for the repair, replacement, or labor service to rectify a causal part.

### `ChargeType`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of charge. Possible values are: The default value is `Replaced Part`. `Labor`, `Other`, or `Replaced Part`.

### `ChargeTypeCodeId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique code that identifies the labor charge or expense. This field is a relationship field.
-   **Relationship Name**: ChargeTypeCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet

### `ClaimCoverageId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the claim coverage record associated with the Claim Coverage Payment Detail. This field is a relationship field.
-   **Relationship Name**: ClaimCoverage
-   **Relationship Type**: Lookup
-   **Refers To**: ClaimCoverage

### `ClaimedAmount`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount claimed by the claimant as a part of the claim coverage payment detail.

### `Comment`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The comments made by the warranty claims adjudicator while adjudicating the claim coverage payment detail.

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the claim coverage payment detail.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the claim coverage payment detail.

### `PriceBookEntryId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The entry of the product related to the replacement part in the price book. This field is a relationship field.
-   **Relationship Name**: PriceBookEntry
-   **Relationship Type**: Lookup
-   **Refers To**: PricebookEntry

### `ProductRelatedMaterialId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product related material record that defines the association between the replacement part and the product associated with the claim. This field is a relationship field.
-   **Relationship Name**: ProductRelatedMaterial
-   **Relationship Type**: Lookup
-   **Refers To**: ProductRelatedMaterial

### `Quantity`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The quantity of parts replaced or the number of labor hours.

### `ReplacementPartId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product part that's a replacement for the defective part. This field is a relationship field.
-   **Relationship Name**: ReplacementPart
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### `ReturnOrderId`

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the return order related to the claim coverage payment detail. This field is a relationship field.
-   **Relationship Name**: ReturnOrder
-   **Relationship Type**: Lookup
-   **Refers To**: ReturnOrder

### `ReturnOrderLineItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the return order line item related to the claim coverage payment detail. This field is a relationship field.
-   **Relationship Name**: ReturnOrderLineItem
-   **Relationship Type**: Lookup
-   **Refers To**: ReturnOrderLineItem

### `Status`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of claim coverage payment detail. Possible values are: `Approved`, `None`, or `Rejected`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ClaimCoveragePaymentDetailChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ClaimCoveragePaymentDetailFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ClaimCoveragePaymentDetailHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

