---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1157915351f825ed8bcf356fd2abfcf3017e7e6b37136bf923057a4836a3f1f8
title: BundleBasedAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-bundlebasedadjustment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-bundlebasedadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8c782194f350aff30e9fb3d095a7b314fc1a1a7946f8e1c138ce3ebbf2dd7a2
products:
  - Revenue Cloud
---

# BundleBasedAdjustment

Represents the association between the product selling model and the price adjustment for a product or service being sold as a bundle. This object stores information of the product or service's price, the discounts applied, along with its value for a given date range. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of pricing adjustment being made.

Possible values are `Amount`, `Override`, or `Percentage`.

### AdjustmentValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The type of pricing adjustment being made.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: ISO code of the currency. Must be one of the valid alphabetic, three-letter currency ISO codes defined by the ISO 4217 standard, such as USD, GBP, or JPY. Must be unique within your organization.

Possible values are `BHD`—Bahraini Dinar, `JPY`—Japanese Yen, or `USD`—U.S. Dollar.

The default value is `USD`.

### EffectiveFrom

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when the bundle based adjustment comes into effect.

### EffectiveTo

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time till when the bundle based adjustment remains effective.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the bundle based adjustment was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the bundle based adjustment was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the bundle based adjustment record.

### ParentProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents the immediate parent in the product bundle that the price is configured for.

This field is a relationship field.

-   **Relationship Name**: ParentProduct
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ParentProductSellingModelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The immediate parent node of a product selling model when nodes are represented in a hierarchial structure.

This field is a relationship field.

-   **Relationship Name**: ParentProductSellingModel
-   **Relationship Type**: Lookup
-   **Refers To**: ProductSellingModel

### PriceAdjustmentScheduleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The price adjustment schedule associated with the bundle based adjustment record.

This field is a relationship field.

-   **Relationship Name**: PriceAdjustmentSchedule
-   **Relationship Type**: Lookup
-   **Refers To**: PriceAdjustmentSchedule

### PricingTerm

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The number of pricing term units in the pricing term. Used with PricingTermUnit to define the length of the pricing term. For example, if PricingTermUnit is Months and this field is 1, the subscription is priced monthly.If the selling model is one-time, this field must be null.

### PricingTermUnit

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The unit of time used to define the pricing term. Used with PricingTerm to define the length of the pricing term. For example, if this field is Months and PricingTerm is 1, the subscription is priced monthly. If the selling model is one-time, this field must be null.

Possible values are `Annual`—Years, `Months`, `Quarterly`, or `Semi-Annual`.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the product associated with the product bundle set.

This field is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductSellingModelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The ID of the ProductSellingModel record associated with this bundle based adjustment record.

This field is a relationship field.

-   **Relationship Name**: ProductSellingModel
-   **Relationship Type**: Lookup
-   **Refers To**: ProductSellingModel

### RootBundleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents the structural root product in a product's bundle that the price is configured for.

This field is a relationship field.

-   **Relationship Name**: RootBundle
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### RootProductSellingModelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The root product selling model. The primary or base product selling method.

This field is a relationship field.

-   **Relationship Name**: RootProductSellingModel
-   **Relationship Type**: Lookup
-   **Refers To**: ProductSellingModel

### SellingModelType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Indicates whether the product is sold as a one-time sale, an evergreen subscription, or a subscription with a defined term.

Possible values are `Evergreen`, `OneTime`—One Time, or `TermDefined`—Term-Defined.

The default value is `OneTime`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[BundleBasedAdjustmentFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[BundleBasedAdjustmentHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

