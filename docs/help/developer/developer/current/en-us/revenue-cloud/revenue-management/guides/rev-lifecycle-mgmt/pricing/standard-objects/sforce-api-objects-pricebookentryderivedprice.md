---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1c731309555fcfe641ce8fda0079d3b4f9d251c683b7ff868b555de568a89a2
title: PriceBookEntryDerivedPrice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-pricebookentryderivedprice.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricebookentryderivedprice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e3455e21be6225a75da485f6f515a4710ea68f7d5eed38a9fb06f5c8f5e4bc5
products:
  - Revenue Cloud
---

# PriceBookEntryDerivedPrice

Represents the price of a product that’s derived from another source such as a product or an asset. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContributingProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Source product from which the derived price is calculated. The source product is associated with the derived price product.

This field is a relationship field.

-   **Relationship Name**: ContributingProduct
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: ISO code for any currency allowed by the organization. Available only if the multicurrency feature is enabled.

Valid values are `BHD`—Bahraini Dinar, `JPY`—Japanese Yen, or `USD`—U.S. Dollar.

The default value is `USD`.

### DerivedPricingScope

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Scope of the product based on which the derived price is calculated.

Valid values are `Both`, `NonTransactional`, or `Transactional`.

### EffectiveFrom

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Date and time when the derived pricing comes into effect.

### EffectiveTo

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date and time when the derived pricing is no longer in effect.

### Formula

-   **Type**: string
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Coded format of the formula used to calculate the derived price of a product from another product or asset.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last referred to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the derived price record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who created the record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PricebookEntryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Price book entry associated with the source product.

This field is a relationship field.

-   **Relationship Name**: PricebookEntry
-   **Relationship Type**: Lookup
-   **Refers To**: PricebookEntry

### PricebookId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Price book associated with the source product.

This field is a relationship field.

-   **Relationship Name**: Pricebook
-   **Relationship Type**: Lookup
-   **Refers To**: Pricebook2

### PricingSource

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Pricing type used to calculate the derived price of the product.

Valid values are `Header` or `Product`.

### ProductId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Product associated with the derived pricing.

This field is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductSellingModelId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Product selling model associated with this record.

This field is a relationship field.

-   **Relationship Name**: ProductSellingModel
-   **Relationship Type**: Lookup
-   **Refers To**: ProductSellingModel

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PriceBookEntryDerivedPriceFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[PriceBookEntryDerivedPriceHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[PriceBookEntryDerivedPriceShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

