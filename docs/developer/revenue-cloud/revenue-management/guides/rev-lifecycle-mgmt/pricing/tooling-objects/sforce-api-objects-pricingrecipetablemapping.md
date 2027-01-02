---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8540385905a2d8898a5c9e36b01e927da75b053caeaf328498cdd9485bda2b4
title: PricingRecipeTableMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/tooling-objects/sforce-api-objects-pricingrecipetablemapping.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingrecipetablemapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68de7e66234c621cc552d56bb47cff1204b29a4f5ef6895231ca0d31d69390a0
products:
  - Revenue Cloud
---

# PricingRecipeTableMapping

Represents the mapping of pricing components of a lookup table with the chosen pricing recipe. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### FileBasedDecisionTableName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the file-based decision table.

### IsInternal

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the price recipe field mapping record is created internally by the platform (true) or not (false).

The default value is `false`.

### LookupTableId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The lookup table associated with the mapped fields.

This field is a polymorphic relationship field.

-   **Relationship Name**: LookupTable
-   **Relationship Type**: Lookup
-   **Refers To**: DecisionMatrixDefinition, DecisionTable

### PricingComponentType

-   **Type**: Pricing Element Type enumerated list
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The pricing component field data on which the decision table is built.

Possible values are:

-   `AttributeDiscount`—Attribute Based Discount
-   `BundleDiscount`—Bundle Based Discount
-   `DerivedPricing`
-   `ListPrice`—List Price
-   `PriceAdjustmentMatrix`
-   `PromotionsDiscount`
-   `VolumeDiscount`—Volume Based Discount
-   `VolumeTierDiscount`—Tier Discount
-   `DiscountDistributionService`. This value is available in API version 60.0 and later.
-   `MinimumPrice`. This value is available in API version 62.0 and later.
-   `RuleFetch`. This value is available in API version 64.0 and later.
-   `AssetDiscovery`. This value is available in API version 64.0 and later.

### PricingRecipeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The pricing data store associated with this pricing recipe field mappings.

This field is a relationship field.

-   **Relationship Name**: PricingRecipe
-   **Relationship Type**: Lookup
-   **Refers To**: PricingRecipe

