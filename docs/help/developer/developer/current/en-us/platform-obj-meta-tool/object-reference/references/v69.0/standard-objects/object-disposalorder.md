---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbb3f44414fefa8ecd96175c8e0562c8a66cd954dd9c1bacac22d0efb6e11546
title: DisposalOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-disposalorder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cb3939945b3f64a7590d2d16786e648a017b05a6c833396d033549787ac9a83
products:
  - Salesforce Platform
---

# DisposalOrder

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualPickupDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalCoordinatorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DisposalCoordinator
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### DisposalCost

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### DisposalDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DisposalMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### DisposalVendorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DisposalVendor
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ExpectedPickupDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Disposal Order.

### Notes

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### PickupAddress

- **Type:** address
- **Properties:** Filter, Nillable

### PickupCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PickupCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PickupCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PickupGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### PickupLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### PickupLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### PickupPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PickupState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PickupStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PickupStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PurchaseOrderNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### RequestedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** RequestedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

### VendorCaseNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DisposalOrderHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DisposalOrderFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

