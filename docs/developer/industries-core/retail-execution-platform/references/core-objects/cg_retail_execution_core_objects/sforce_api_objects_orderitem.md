---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e17b7818746a40427ee4dcd82482382175a91cc10f952d7306104c8741bad14f
title: OrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_orderitem.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_orderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba5ece71f0418ebfa1dc64ef597fec066b2c46423f729b395471a32cba280232
products:
  - Consumer Goods
---
# OrderItem

Represents an order product that your organization sells.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AvailableQuantity

**Type:** double

**Properties:** Filter, Nillable, Sort

**Description:** The amount of an order product that is available to be reduced. Value must be greater than or equal to 0. An order product is reducible only if AvailableQuantity is greater than 0. Value is always 0 if the order product’s parent order is a reduction order.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Text description of this object. For Commerce stores, during checkout, this field is populated with the value of a product name. The product name is copied from the CartItem.Name field of a cart item that corresponds to the OrderItem .

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Optional. Last day the order product is available.

### IsAuthorizationListProduct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the product is in the authorized product listing or assortment. When true, the product has been pre-approved for this customer based on configured assortments and authorization lists.

### IsOutOfStock

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether product is unavailable or out of stock when added to order.

### IsPreviouslyOrderedItem

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the product was included in customer's previous orders using same order specification.

### IsPromotedProduct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the product is part of any promotion.

### ListPrice

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort

**Description:** List price for the order product. Inherited value from the associated PriceBookEntry upon order product creation.

### ManualOverridePrice

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The internal system price for manually overridden or special pricing scenarios.

### OrderId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. ID of the order that this order product is a child of. This field is a relationship field.

**Relationship Name:** Order

**Relationship Type:** Lookup

**Refers To:** Order

### OrderItemNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Automatically generated number that identifies the order product.

### OrderItemSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** OrderItemSpec

**Relationship Type:** Lookup

**Refers To:** OrderItemSpec

### OriginalOrderItemId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** Required if isReductionOrder on the parent order is true . ID of the original order product being reduced. This field is a relationship field.

**Relationship Name:** OriginalOrderItem

**Relationship Type:** Lookup

**Refers To:** OrderItem

### PricebookEntryId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. ID of the associated PricebookEntry. Specify this field when creating OrderItem records. It can’t be changed in an update. If you have a B2B Commerce, B2B Commerce Starter, B2B Commerce Growth, or B2B Commerce Plus license, Salesforce users can create orders without price books and order items without price book entries. This field is a relationship field.

**Relationship Name:** PricebookEntry

**Relationship Type:** Lookup

**Refers To:** PricebookEntry

### Product2Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** ID of the Product2 associated with this OrderItem. This field is a relationship field.

**Relationship Name:** Product2

**Relationship Type:** Lookup

**Refers To:** Product2

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### Quantity

**Type:** double

**Properties:** Create, Filter, Sort, Update

**Description:** Required. Number of units of this order product.

### RecommendedQuantity

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The quantity suggested by system based on order history, delivery patterns, or quantity suggestion from item template.

### RemainingQuantity

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The quantity remaining to be fulfilled or delivered after partial fulfillment.

### ServiceDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Start date for the order product. Label is Start Date .

### TargetQuantity

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The predefined target quantity for this item (from pre-orders, quotas, or planning).

### TotalLineAmount

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The line amount of the order product, before price adjustments, inclusive of quantity, and pricing term count for subscription. The decimal places for this value must match the decimal places for the currency being used. For example, if the currency is the US dollar, the decimal place for TotalLineAmount must be 2. If the currency is the Japanese yen, the decimal place for TotalLineAmount must be 0. This field is available with Salesforce Order Management or Revenue Cloud. This field is available in API v48.0 and later.

### TotalPrice

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** Total price for this order product. The calculations for this field’s value are different if Commerce Orders are enabled.

### UnitPrice

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Unit price for the order product.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[OrderItemHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
