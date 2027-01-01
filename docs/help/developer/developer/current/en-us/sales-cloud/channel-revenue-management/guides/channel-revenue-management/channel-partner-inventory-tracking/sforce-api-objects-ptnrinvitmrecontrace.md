---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e96c1fe74da0f7ad06757ae0b64ecfa54a75a80dc0c81bb377cfe5a43b553b4
title: PtnrInvItmReconTrace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/sforce-api-objects-ptnrinvitmrecontrace.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-ptnrinvitmrecontrace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02b5425537ed77ce19df62b84968bdee1e292a5ebf92b8bc73cdd5832e3406e7
products:
  - Sales Cloud
---

# PtnrInvItmReconTrace

Represents the source of a partner's calculated unsold inventory on a specific date. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InTransitQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The inventory quantity that's currently in transit.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the currency ISO code for the currency fields.
-   **Default value**: `USD`
-   **Possible values**:

    -   `INR`—Indian Rupee
    -   `KWD`—Kuwaiti Dinar
    -   `USD`—U.S. Dollar

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the partner's inventory.

### PartnerUnsoldInventoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The partner unsold inventory associated with the partner inventory item reconciliation traceability.

    This field is a relationship field.

-   **Relationship Name**: PartnerUnsoldInventory
-   **Refers To**: PartnerUnsoldInventory

### PtnrInvItmReconId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The partner inventory item reconciliation associated with the partner inventory item reconciliation traceability.
-   **Relationship Name**: PtnrInvItmRecon
-   **Relationship Type**: Master-detail
-   **Refers To**: PtnrInvItmRecon (the master object)

### UnsoldQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The unsold quantity of the partner's inventory.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PtnrInvItmReconTraceHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

