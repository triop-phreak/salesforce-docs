---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4a5d77440999915f666a054c2f107cd59f99a5d12d347414774831a26accd83
title: PartnerUnsoldInventory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/sforce-api-objects-partnerunsoldinventory.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-partnerunsoldinventory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a6f56aa00fd07f5b0fa233ef3ec5b232475aabc47df0452880a3f2b2a5a79a2
products:
  - Sales Cloud
---

# PartnerUnsoldInventory

Tracks the product quantities available with a partner at a specific price. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the partner or the distributor account for which the sale has happened.
-   **Relationship Name**: Account
-   **Refers To**: Account

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the currency ISO code for the currency fields.
-   **Default value**: `USD`
-   **Possible values**:

    -   `INR`—Indian Rupee
    -   `KWD`—Kuwaiti Dinar
    -   `USD`—U.S. Dollar

### ExecutionReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique execution reference number for the unsold inventory.

### InTransitQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The inventory quantity that's currently in transit.

    This field is a calculated field.


### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location of partner to which this sale is received.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the partner unsold inventory record.

### OnHoldCreditQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The inventory quantity that's on hold for being credited. This quantity is a sum of the quantity of all related partner unsold inventory ledgers with the Credit transaction type and the On Hold status.

    This field is a calculated field.


### OnHoldQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The quantity of inventory kept on hold for a product that has been ordered but not yet shipped.

    This field is a calculated field.


### OrigUnsoldInventoryValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total value of the original quantity of unsold units that's calculated by multiplying the original number of unsold units with the unit price.

    This field is a calculated field.


### OriginalQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Sort
-   **Description**: Required. The total value of the original quantity.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user or group that owns the partner unsold inventory record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PriceProtectionExpiryDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the price protection option expires for the inventory.

### PriceProtectionStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the price protection option is valid for the inventory.

### PriceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Required. The type of price at which the item is sold.
-   **Possible values**:

    -   `ContractPrice`
    -   `ListPrice`

### ProcessingStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The asynchronous processing status, which is used to determine the eligibility for price protection.
-   **Possible values**:

    -   `Error`
    -   `Processed`

### ProcessingStatusReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for the status of the asynchronous process.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the product that is being sold.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### RebatePartnerSpecialPrcTrmId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rebate partner special pricing term that's used to determine the start and end date of the ship and debit program that's associated with the partner unsold inventory.

    This field is a relationship field.

-   **Relationship Name**: RebatePartnerSpecialPrcTrm
-   **Refers To**: RebatePartnerSpecialPrcTrm

### RebateTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the rebate type which is associated with the partner unsold inventory record.

    This field is a relationship field.

-   **Relationship Name**: RebateType
-   **Refers To**: ProgramRebateType

### RemainingQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The remaining quantity, which is updated based on the debits point of sale.

    This field is a calculated field.


### RmnUnsoldInventoryValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total value of the leftover quantity of unsold units that's calculated by multiplying the number of leftover unsold units with the unit price.

    This field is a calculated field.


### ShipAndDebitPgmEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the ship and debit program ends.

### ShipAndDebitPgmStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the ship and debit program starts.

### SourcePartnerUnsoldInvId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The source partner unsold inventory record that's used to create a new partner unsold inventory record containing the updated product price.

    This field is a relationship field.

-   **Relationship Name**: SourcePartnerUnsoldInv
-   **Refers To**: PartnerUnsoldInventory

### TotalRebateClaimConsumedQty

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total quantity of the partner unsold inventory that's consumed to calculate amounts of rebate claims. It's the sum of the rebate claim consumed quantities of the partner unsold inventory ledgers that are related to a partner unsold inventory.

    This field is a calculated field.


### TransactionDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The transaction date of the sale.

### TransactionReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference ID for the credit transaction to the partner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: TransactionReference
-   **Refers To**: TransactionJournal

### UnitPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The price at which the product is sold.

### StockRotProgramRebateType

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program rebate type that determines stock rotation eligibility for this inventory item.

    This field is a relationship field.

-   **Relationship Name**: Program Rebate Type
-   **Refers To**: Program Rebate Type

### StockRotationStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which this inventory item becomes eligible for stock rotation.

### StockRotationEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date after which this inventory item is no longer eligible for stock rotation.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartnerUnsoldInventoryHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PartnerUnsoldInventoryOwnerSharingRule](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [PartnerUnsoldInventoryShare](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

