---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44906a76d4df41ef86e638da3beaafbd74f1689505593555c00c47bcf498066c
title: InventoryOperation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-inventoryoperation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-inventoryoperation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c861ef9ff99113aac9365a25fc376e10de2b1a1161bf74ddc5af306f7fc2c7c2
products:
  - Life Sciences
---

# InventoryOperation

Represents operations performed on the inventory, such as transfers, disbursements, or adjustments. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Stores additional information about the inventory operation.

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The comments for the inventory operation.

### DestinationAddressId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address at which the products are delivered.

  This field is a relationship field.

- **Relationship Name**: DestinationAddress
- **Refers To**: Address

### DestinationLocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the destination location associated with the inventory operation.

  This field is a relationship field.

- **Relationship Name**: DestinationLocation
- **Refers To**: Location

### DestinationLocationUserId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the primary user associated with the destination location of the inventory operation.

  This field is a relationship field.

- **Relationship Name**: DestinationLocationUser
- **Refers To**: User

### IsDuplicate

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the inventory operation is a duplicate (`true`) or not (`false`).
- **Default value**: `false`

### IsException

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the inventory operation has any exception (`true`) or not (`false`).
- **Default value**: `false`

### IsSystemCreated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the inventory operation is created by the system (`true`) or not (`false`).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the inventory operation record.

### OperationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of inventory operation.
- **Possible values**:

  - `Adjustment`
  - `Disbursement`
  - `Return`
  - `Transfer`
  - `TransferIn`—Transfer In
  - `TransferOut`—Transfer Out

### OpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The opportunity associated with the inventory operation.

  This field is a relationship field.

- **Relationship Name**: Opportunity
- **Refers To**: Opportunity

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the inventory operation record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProductRequestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the product request associated with the inventory operation.

  This field is a relationship field.

- **Relationship Name**: ProductRequest
- **Refers To**: ProductRequest

### RelatedOperationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the related operation associated with the inventory operation.

  This field is a relationship field.

- **Relationship Name**: RelatedOperation
- **Refers To**: InventoryOperation

### ShipmentStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status indicating the condition of the shipment.

### SourceLocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the source location associated with the inventory operation.

  This field is a relationship field.

- **Relationship Name**: SourceLocation
- **Refers To**: Location

### SourceLocationUserId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the primary user associated with the source location of the inventory operation.

  This field is a relationship field.

- **Relationship Name**: SourceLocationUser
- **Refers To**: User

### VisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the visit associated with the inventory operation.

  This field is a relationship field.

- **Relationship Name**: Visit
- **Refers To**: Visit

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InventoryOperationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [InventoryOperationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [InventoryOperationShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
