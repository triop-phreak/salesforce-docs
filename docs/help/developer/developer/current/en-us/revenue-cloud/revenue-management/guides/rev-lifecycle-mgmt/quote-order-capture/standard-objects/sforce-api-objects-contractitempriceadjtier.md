---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a041542e6f222033c8b48cc2214daad86b64cd2c845294c2bb658481cc7d3e2f
title: ContractItemPriceAdjTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-contractitempriceadjtier.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-contractitempriceadjtier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49d6b96eca673dd8ef925209994b7ed6cc47a5aca5a95de6334a377821c337a5
products:
  - Revenue Cloud
---

# ContractItemPriceAdjTier

Represents the tiers of a price adjustment to a product on a contract. This object is available in API version 63.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available with Revenue Management.

## Fields

### ContractItemPriceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract item price ID associated with the contract item price adjustment tier.

This field is a relationship field.

-   **Relationship Name**: ContractItemPrice
-   **Relationship Type**: Master-detail
-   **Refers To**: ContractItemPrice (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp when the current user last viewed this record or list view. If this value is null, the user accessed this record or list view (`LastReferencedDate`) but didn’t view it.

### LowerBound

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The minimum quantity for the adjustment to be applicable.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### TierType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of adjustment tier.

Valid values are `AdjustmentAmount`, `AdjustmentPercentage`, or `OverrideAmount`.

### TierValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The price adjustment value.

### UpperBound

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum quantity for the adjustment to be applicable.

## Associated Objects

This object has associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ContractItemPriceAdjTierFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[ContractItemPriceAdjTierHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

