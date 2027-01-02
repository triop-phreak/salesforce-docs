---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92021a806426abb2660b25c1db9faba726ddee5a6d9b4db0e8f5e783d818b2ce
title: RebateMemberClaimAggregate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebatememberclaimaggregate.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebatememberclaimaggregate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e408a3598eb3f1b6f5e9c6298ebbad4dfa191a4a396e73ea1f1f3822135c038
products:
  - Sales Cloud
---

# RebateMemberClaimAggregate

Represents information about the aggregated claim quantity and amount for a rebate member per product. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The currency ISO code associated with the record. This is available when multiple currencies are enabled.
-   **Default value**: `EUR`
-   **Possible values**:

    -   `EUR`—Euro
    -   `USD`—U.S. Dollar

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated name of the rebate member claim aggregate.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the rebate member claim aggregate record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PriceType

-   **Type**: Picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update.
-   **Description**: Specifies the basis on which the product was sold in a rebate claim. Used to distinguish between standard and contract pricing strategies when calculating rebate eligibility.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product for which the rebate claim was made.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### RebateProgramMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The rebate program member for whom the claim was made.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramMember
-   **Relationship Type**: Lookup
-   **Refers To**: RebateProgramMember

### TotalClaimedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The total amount that's already claimed.

### TotalClaimedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The total product quantity that's already claimed.

