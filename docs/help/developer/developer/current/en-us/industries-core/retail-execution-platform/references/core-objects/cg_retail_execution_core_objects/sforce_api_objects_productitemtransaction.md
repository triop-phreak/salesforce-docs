---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa6e95242b91e4d1b2a3f93ca231245043b7dbd8127e08bf1284163f8dfc4b9c
title: ProductItemTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productitemtransaction.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productitemtransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c4265edcf43d47f93c213abc4c9de2b5bfb017e6c4f3c3cddbefd82aa4c8037
products:
  - Consumer Goods
---
# ProductItemTransaction

Represents an action taken on a product item. Product item transactions track when a product is consumed, replenished, adjusted, or transferred. Product item transactions are auto-generated records that specify the quantity of products impacted by the action.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** A description of the transaction. The description is blank when the transaction record is created, but can be updated.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### ProductItemId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The associated product item. This is a relationship field.

**Relationship Name:** ProductItem

**Relationship Type:** Master-Detail

**Refers To:** ProductItem

### ProductItemTransactionNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** (Read Only) Auto-generated number identifying the product item transaction.

### ProductionBatchId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The production batch associated with transacted products.

This is a relationship field.

**Relationship Name:** ProductionBatch

**Relationship Type:** Lookup

**Refers To:** ProductionBatch

### Quantity

**Type:** double

**Properties:** Create, Filter, Sort

**Description:** The quantity of the product item involved in the transaction. If inventory was consumed, the quantity is negative.

### RelatedRecordId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** (Read Only) The product consumed or product transfer related to the action. If the action wasn’t related to consumption or transfer, the related record is blank. This is a polymorphic relationship field.

**Relationship Name:** RelatedRecord

**Relationship Type:** Lookup

**Refers To:** OrderItem, ProductTransfer, Visit

### TransactionType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** The action that the transaction tracks. Replenished: When a part is stocked at a location. A Replenished transaction is created when a product item is created. Consumed: When parts are consumed to complete a work order. A Consumed transaction is created when a record is added to the Products Consumed related list on a work order or work order line item. Adjusted: When there’s a discrepancy or a change in consumption. An Adjusted transaction is created when a product item’s Quantity on Hand is edited, a product consumed is updated or delete, or a product transfer is deleted. Transferred: When parts are transferred between locations.

Possible values are:

-   `Adjusted`
-   `Consumed`
-   `Replenished`
-   `Transferred`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductItemTransactionHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
