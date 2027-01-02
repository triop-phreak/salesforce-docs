---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba21b9d9cb6cc47c5e221dc9b2ed702287cc9dcc15e58aa267b1329319ea9c6b
title: RateAdjustmentByTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/standard-objects/sforce-api-objects-rateadjustmentbytier.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-rateadjustmentbytier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 905753061c6ac4e835a061766f0a36f0c1a4cbd9105d89fcadcf717222967526
products:
  - Revenue Cloud
---

# RateAdjustmentByTier

Represents the adjustments for the rate of a resource that’s determined based on the specified tiers. This object stores information about the type of adjustment used, the value of the adjustment type, and any applicable boundaries. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of rate adjustment.

Valid values are `Amount`, `Override`, or `Percentage`.

### AdjustmentValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Value of the rate adjustment based on the selected adjustment type.

### EffectiveFrom

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: Date and time when the associated rate card entry comes into effect.

### EffectiveTo

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time until when the associated rate card entry remains effective.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last referred to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last viewed a record related to this record.

### LowerBound

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Minimum quantity of the rate adjustment value that can be applied to the record. This value must be a positive integer and must be less than the upper bound of the tier.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-generated identifier for the rate adjustment by tier record.

### ProductId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: ID of the product whose resource is being used as the associated rate card entry.

This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProductSellingModelId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: ID of the product selling model for the associated rate card entry record.

This field is a relationship field.

-   **Relationship Name**: ProductSellingModel
-   **Refers To**: ProductSellingModel

### RateCardEntryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the rate card entry associated with this rate adjustment by tier record.

This field is a relationship field.

-   **Relationship Name**: RateCardEntry
-   **Relationship Type**: Master-detail
-   **Refers To**: RateCardEntry (the master object)

### RateCardEntryStatus

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Status of the rate card entry associated with this rate adjustment by tier.

Valid values are `Active`, `Draft`, or `Inactive`. The default value is `Draft`. Available in API version 63.0 and later.

### RateCardId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the rate card of the associated rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateCard
-   **Refers To**: RateCard

### RateUnitOfMeasureId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the standard unit of measure record of the associated rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateUnitOfMeasure
-   **Refers To**: UnitOfMeasure

### RateUnitOfMeasureName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Name of the standard unit of measure record of the associated rate card entry.

### UpperBound

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Maximum quantity of the rate adjustment value that can be applied to the record. This value must be a positive double and must be greater than the lower bound of the tier.

### UsageResourceId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the resource selected for the associated rate card entry.

This field is a relationship field.

-   **Relationship Name**: UsageResource
-   **Refers To**: UsageResource

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[RateAdjustmentByTierFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[RateAdjustmentByTierHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

