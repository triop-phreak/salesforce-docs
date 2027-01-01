---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0a23945ba64ce03818551ba6c89a53da6ef5e8fb887bc1e2b033ddbf6a46ea0
title: PtnrInvItmRecon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/sforce-api-objects-ptnrinvitmrecon.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-ptnrinvitmrecon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d08a09747e34b82d00ea5d5226af7ebf7c40f2353f7738c88d6f9159c0396ae1
products:
  - Sales Cloud
---

# PtnrInvItmRecon

Represents a partner reported inventory reconciliation for a product at a location for a particular price. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The account of the partner whose inventory is reconciled.

    This field is a relationship field.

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
-   **Description**: A reference number in an execution process, such as a data processing engine definition, that's used to match the partner inventory item reconciliation with its related partner inventory item reconciliation traceabilities.

### LastSynchronizationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The most recent data and time when an execution process, such as a data processing engine definition, is launched to reconcile the partner's reported inventory with the calculated inventory.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location ID of the partner's inventory.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the partner's inventory.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The product ID for which the partner's inventory is reconciled.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### PtnrInvReconId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The partner inventory reconciliation ID that's associated with the partner inventory item reconciliation.

    This field is a relationship field.

-   **Relationship Name**: PtnrInvRecon
-   **Relationship Type**: Master-detail
-   **Refers To**: PtnrInvRecon (the master object)

### QuantityDifference

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The difference between the total unsold quantity and the reported quantity.

    This field is a calculated field.


### ReportedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity that's reported by the partner for a product in their inventory. The reported quantity is reconciled against the total unsold quantity.

### SourceReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record that's the source of the partner inventory item reconciliation.

    This field is a polymorphic relationship field.

-   **Relationship Name**: SourceReferenceRecord
-   **Refers To**: PartnerStagedData

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the partner inventory item reconciliation.
-   **Default value**: `New`
-   **Possible values**:

    -   `Closed`
    -   `InProgress`
    -   `New`

### TotalUnsoldQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total unsold quantity of a product in the partner's inventory that's calculated based on the partner's sales transactions. The total unsold quantity is a sum of the unsold quantity in all partner inventory item reconciliation traceability associated with the partner inventory item reconciliation.

    This field is a calculated field.


### TotalInTransitQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total quantity of a product currently in transit to the partner's inventory, based on partner transit time. It represents items that have been shipped but not yet received.

    This field is a calculated field.


### UnitPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The unit price of the product for which the partner's inventory is reconciled.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PtnrInvItmReconHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

