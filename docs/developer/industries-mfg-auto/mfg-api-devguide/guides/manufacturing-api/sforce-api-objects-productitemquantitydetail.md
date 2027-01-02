---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0be91c147eb662af524ce634b6bc00ebb7dd52f1c6275c5e2d835ba2b1e456e
title: ProductItemQuantityDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productitemquantitydetail.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productitemquantitydetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db89dbb5da06becd2de8b323a3c0af6d0e78a56965b2eb6e473d8aa0fbbd972a
products:
  - Manufacturing
---

# ProductItemQuantityDetail

Represents the quantity of a product item by state, such as incoming or unusable, and the physical state of those units, such as damaged or expired. This object is available in API version 68.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the Product Item Quantity Detail.

### ProductItemId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The product item associated with the Product Item Quantity Detail.

  This field is a relationship field.

- **Relationship Name**: ProductItem
- **Relationship Type**: Master-detail
- **Refers To**: ProductItem (the master object)

### ProductItemState

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The state of the product items for which the quantity is recorded.
- **Possible values**:

  - `Incoming`
  - `Unusable`

### Quantity

- **Type**: double
- **Properties**: Filter, Sort
- **Description**: The quantity of the product items in the specified state.

### Type

- **Type**: picklist
- **Properties**: Filter, Group, Sort
- **Description**: The physical state of the product items, such as damaged or expired.
