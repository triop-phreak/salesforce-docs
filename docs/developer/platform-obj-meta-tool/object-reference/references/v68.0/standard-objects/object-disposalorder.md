---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6edd0bda45cb687a52166ec2516268fea83351cc752aab3e2495feef82d04426
title: DisposalOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-disposalorder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b958c566d15494d4b988f4458c8274300f337cb11efe2ab453ad2c445580c06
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

