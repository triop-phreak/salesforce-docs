---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74a050aaf73cf88b8ab4649ad6a49752f7ec05cb57eb5e7b25aaa840c1011631
title: RebatePartnerSpecialPrcTrm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebatepartnerspecialprctrm.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebatepartnerspecialprctrm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08acd88edc0e63c52f917f25710c9542e92a564c6a674bdd645f4f64cdc01a04
products:
  - Sales Cloud
---

# RebatePartnerSpecialPrcTrm

Represents information about the special pricing term for a ship and debit program. This object is available in API version 58.0 and later.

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

### Discount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The agreed discount for a product unit between the manufacturer and the distributor as part of the special pricing terms for a ship and debit program. Between `ReferencePricePerUnit` and `Discount`, only one field can be added or used.

### IsDiscountByPercent

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the discount is given by percentage (`true`) or amount (`false`).
-   **Default value**: `false`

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The user-defined name of the rebate partner special pricing term.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the rebate partner special pricing term.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product associated with the rebate partner special pricing term.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductQtyUnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure associated with the product quantity.

    This field is a relationship field.

-   **Relationship Name**: ProductQtyUnitOfMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### ProductQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The threshold quantity for a product agreed between the manufacturer and the distributor as part of the special pricing terms for a ship and debit program.

### RebateProgramMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The rebate program member associated with the rebate partner special pricing term.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramMember
-   **Relationship Type**: Lookup
-   **Refers To**: RebateProgramMember

### ReferencePricePerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price of a product unit that’s agreed upon between the manufacturer and the distributor as part of the special pricing term. Between ReferencePricePerUnit and Discount, only one field can be added or used.

### SalePricePerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The actual price of each unit of the product that's sold to the partner by the manufacturer.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the rebate partner special pricing term.
-   **Default value**: `Draft`
-   **Possible values**:

    -   `Active`
    -   `Draft`
    -   `Inactive`

