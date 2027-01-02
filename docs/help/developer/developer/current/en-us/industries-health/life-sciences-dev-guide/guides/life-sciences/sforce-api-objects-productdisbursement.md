---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7528cd37b0119c7ce5467cb24d4c01ee02b421ac78182405e6d279a1058a9004
title: ProductDisbursement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-productdisbursement.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-productdisbursement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fafa389558e59fe13f9a52d91601e9ac8871b005e1db450b80fa85a898e0ed1
products:
  - Life Sciences
---

# ProductDisbursement

Represents details about the product being disbursed. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Stores additional information about the product disbursement.

### Comments

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The comments for the product disbursement.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the products disbursed.

### DisbursementDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time of the product disbursement.

### DisbursementToAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The destination account associated with the product disbursed.

  This field is a relationship field.

- **Relationship Name**: DisbursementToAccount
- **Refers To**: Account

### InventoryCountReferenceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates the reference record of the inventory count after the disbursement.

  This field is a polymorphic relationship field.

- **Relationship Name**: InventoryCountReference
- **Refers To**: InventoryCntProdtBatchItem

### InventoryOperationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The inventory operation associated with the product disbursement.

  This field is a relationship field.

- **Relationship Name**: InventoryOperation
- **Refers To**: InventoryOperation

### IsDisbursed

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is disbursed (`true`) or not (`false`).
- **Default value**: `false`

### IsProductSerialized

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the product disbursed is serialized (`true`) or not (`false`).
- **Default value**: `false`

### IsResolutionRequired

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether the disbursement was made with insufficient inventory and requires reconciliation after enough stock is available.
- **Default value**: `false`

### IsSignatureCaptured

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the signature was captured during disbursement.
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
- **Description**: The name of the product to be disbursed.

### OpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the opportunity associated with the product disbursement.

  This field is a relationship field.

- **Relationship Name**: Opportunity
- **Refers To**: Opportunity

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner or creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProductId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the product to be disbursed.

  This field is a relationship field.

- **Relationship Name**: Product
- **Refers To**: Product2

### ProductItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the product item at a particular location to be disbursed.

  This field is a relationship field.

- **Relationship Name**: ProductItem
- **Refers To**: ProductItem

### ProductName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the product to be disbursed.

### ProductionBatchId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the production batch of the products disbursed.

  This field is a relationship field.

- **Relationship Name**: ProductionBatch
- **Refers To**: ProductionBatch

### ProductionBatchNumber

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identification number of the batch that the disbursed product belongs to.

### QuantityDisbursed

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The quantity of products that are disbursed.

### QuantityRequested

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The quantity of products requested to be disbursed.

### QuantityUnitOfMeasure

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the unit used to measure the quantity of products disbursed.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the product disbursement.

### ViolationMessage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The violation message for product disbursement.

### ViolationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of violation that happens during the product disbursement.

### VisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the visit associated with the product disbursement.

  This field is a relationship field.

- **Relationship Name**: Visit
- **Refers To**: Visit

### WarningMessage

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The warning message for product disbursement.

### WarningType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of warning displayed during the product disbursement.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProductDisbursementFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ProductDisbursementHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ProductDisbursementShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
