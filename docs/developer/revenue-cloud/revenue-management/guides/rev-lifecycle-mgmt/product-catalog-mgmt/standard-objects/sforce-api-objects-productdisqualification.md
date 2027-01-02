---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6824787a1de13043a38074dbc620ca5de4d4108ce4e20278cccc0197bbc95b8
title: ProductDisqualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/sforce-api-objects-productdisqualification.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productdisqualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42479fb0efa934a02e5c1774810288c907f04d659768a49db2e5b1bce5928b0d
products:
  - Revenue Cloud
---

# ProductDisqualification

Represents disqualification rules for products. The rules determine when the product doesn’t qualify to be displayed to users. The rules are based on user context. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Product Catalog Management must be enabled to access this object.

## Fields

### EffectiveFromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date from which the disqualification rule for the product comes into effect.

### EffectiveToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date to which the disqualification rule for the product ceases to be in effect.

### IsDisqualified

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the product is disqualified based on the disqualification rules (`true`) or not (`false`).

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the product disqualification record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the product disqualification record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product disqualification record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the product disqualification record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the immediate parent product in the product bundle hierarchy.

This field is a relationship field.

-   **Relationship Name**: ParentProduct
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product for which the disqualification rule is defined.

This field is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### Reason

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The reason to disqualify the product.

### RootProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the root product in the product bundle hierarchy.

This field is a relationship field.

-   **Relationship Name**: RootProduct
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProductDisqualificationFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[ProductDisqualificationHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[ProductDisqualificationShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

