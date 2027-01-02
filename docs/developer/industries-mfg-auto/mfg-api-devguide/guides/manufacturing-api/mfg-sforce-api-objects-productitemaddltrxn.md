---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2476bc36ecc1835a6ec6d701b356b762c1378e94542127b0bfef594352c11827
title: ProductItemAddlTrxn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-sforce-api-objects-productitemaddltrxn.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-productitemaddltrxn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4f2c95da011242a1e49f1832a9e1afb45075c304a85d4280d33d182ab1f133a
products:
  - Manufacturing
---

# ProductItemAddlTrxn

Represents an individual transaction that records a change in the state and quantity of a specific product item. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description for the additional transaction associated with the product item.

### ProductBatchItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product batch item associated with the record.

  This field is a relationship field.

- **Relationship Name**: ProductBatchItem
- **Refers To**: ProductBatchItem

### ProductItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product item associated with the record.

  This field is a relationship field.

- **Relationship Name**: ProductItem
- **Refers To**: ProductItem

### ProductItemState

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The state of the product item based on the transaction.
- **Possible values**:
  - `Allocated`
  - `Custom`
  - `Damaged`
  - `OnHand`
  - `Ordered`

### Quantity

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The quantity of the product Item that's affected by the additional transaction.

### RelatedRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The related entity record that represents the source of the transaction.

  This field is a relationship field.

- **Possible values**:

  - `OrderItem`
  - `Inventory Allocation`
  - `WorkOrderLineItem`
  - `ReturnOrderLineItem`
  - `PurchaseRequestLineItem`
  - `ProductTransfer`

- **Relationship Name**: RelatedRecord
- **Refers To**: InventoryItemReservation, ProductTransfer, ReturnOrderLineItem

### TransactionDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time of the additional transaction for the product item.

### TransactionStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The processing status of the additional transaction.
- **Default value**: `Pending`
- **Possible values**:
  - `Failure`
  - `Pending`
  - `Success`

### TransactionStatusMessage

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The comments captured by the system while processing the additional transaction.

### TransactionType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The transaction type for the product item status transaction.
- **Possible values**:
  - `Adjusted`
  - `Allocated`
  - `Custom`
  - `Deallocated`
  - `Inbound Ordered`
  - `Order Canceled`
  - `Inbound Shipped`
  - `Order received`

### UnusableQuantityType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates the physical condition or reason for product unusability, such as damaged or expired.
- **Possible values**:
  - `Damaged`
  - `Expired`
  - `Lost`
  - `Stolen`

## Usage

When you allocate a serialized or batch-managed product, the system first creates a transaction with a quantity of 0 for the reservation. The reservation quantity then increases as child reservation records are added.

- For a serialized product that isn't batch-managed, each instance reservation adds 1 to the reservation quantity. The system then creates a transaction with the combined quantity.
- For a batch-managed product, the system creates one transaction for each batch item with the allocated quantity. To get the allocated quantity, add up the transactions that have `ProductBatchItemId` set.
- For a non-serialized product that isn't batch-managed, the system creates the reservation with its quantity, and the transaction carries that quantity.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProductItemAddlTrxnOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountownersharingrule.htm):** Sharing rules are available for the object.
