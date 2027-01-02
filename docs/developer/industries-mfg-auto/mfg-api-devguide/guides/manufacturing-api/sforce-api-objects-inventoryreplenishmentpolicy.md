---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d46b5a0405d190caa012c7ee4c63a6bedfbaedc4d69197cd0a3dab9944e96db
title: InventoryReplenishmentPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-inventoryreplenishmentpolicy.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-inventoryreplenishmentpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a69ab0f41bbc953495315555b0d70c0601bc024434a0c1621fe00a57552767ec
products:
  - Manufacturing
---

# InventoryReplenishmentPolicy

Represents a policy for replenishing inventory when the inventory quantity reaches a minimum level. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Inventory Replenishment must be enabled.

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the inventory replenishment policy.

### EffectiveEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date the inventory replenishment policy is no longer effective.

### EffectiveStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date on which the inventory replenishment policy becomes effective.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LocationReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The location associated with the inventory replenishment policy.

  This field is a polymorphic relationship field.

- **Relationship Name**: LocationReferenceRecord
- **Refers To**: Location

### MaximumInventoryQuantity

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The maximum quantity for the inventory.

### MinimumInventoryQuantity

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The minimum quantity of the inventory at which the inventory is replenished.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the inventory replenishment policy.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProductReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product or the product classification associated with the inventory replenishment policy.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProductReferenceRecord
- **Refers To**: Product2, ProductCategory

### ReplenishmentAction

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the action taken to replenish inventory.
- **Default value**: `ProductRequest`
- **Possible values**:

  - `ProductRequest`—Product Request

### ReplenishmentQuantityFormula

- **Type**: textarea
- **Properties**: Create, Filter, Sort, Update
- **Description**: The formula to calculate the replenishment quantity. For example, `MaximumInventoryQuantity - ProductItem.QuantityOnHand`.

### ReplenishmentSourceLocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The location from which the product is replenished.

  This field is a relationship field.

- **Relationship Name**: ReplenishmentSourceLocation
- **Refers To**: Location

### ReplenishmentSrcLocCriterion

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the criterion of determining the replenishment source location
- **Default value**: `ReplenishmentSourceLocation`
- **Possible values**:

  - `ProductFulfillmentLocation`—Product Fulfillment Location
  - `ReplenishmentSourceLocation`—Replenishment Source Location

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the inventory replenishment policy.
- **Default value**: `Draft`
- **Possible values**:

  - `Active`
  - `Draft`
  - `Inactive`

### ReplenishmentQuantityBasis

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies what the replenishment policy is to be based on, such as the quantity on hand or the quantity available.
- **Possible values**:

  - `Quantity On Hand`
  - `Quantity Available`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InventoryReplenishmentPolicyHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[InventoryReplenishmentPolicyOwnerSharingRule](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-ownersharingrule.md):** Sharing rules are available for the object.

**[InventoryReplenishmentPolicyShare](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-share.md):** Sharing is available for the object.
