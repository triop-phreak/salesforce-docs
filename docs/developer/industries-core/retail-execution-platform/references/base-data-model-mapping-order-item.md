---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a72b69b85ee43831fd833d2ae008488c8258a3afea2042a1157e7a55c0d6fe1
title: Order Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-order-item.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-order-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23f4c702fe62dbfaaa437448751f93597dec16249deec13785a1dc92c6027a9b
products:
  - Consumer Goods
---
# Order Item

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`Discount`|Stores the discount on the order line. Appears to the sales representative and is used in price calculation.||
|`ListPrice`|Stores the base unit price before any discounts.||
|`NetTotalPrice`|Stores the net value of the order line.||
|`NetUnitPrice`|Stores the net price per unit after pricing is applied.||
|`OrderId`|Links the line to its order.|Yes|
|`Product2Id`|References the product that the line orders.|Yes|
|`Quantity`|Stores the ordered quantity. For free items, the system adjusts it when the quantity of the sales representative is lower than the calculated free quantity.|Yes|
|`QuantityUnitOfMeasureId`|References the unit of measure of the quantity. The system carries it over when it splits lines by unit.|Yes|
|`RelatedOrderItemId`|References the parent line for dependent lines, such as free items or unit-of-measure splits.||
|`TotalAmtWithTax`|Stores the gross value of the line, including tax.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`IsAuthorizationListProduct`|Marks the product as a product on the authorization list of the customer.||
|`IsOutOfStock`|Marks the line as out of stock at ordering time.||
|`IsPreviouslyOrderedItem`|Marks a product that comes from the order history of the customer.||
|`IsPromotedProduct`|Marks a product that is part of an active promotion.||
|`ManualOverridePrice`|Stores the special price that the sales representative enters manually.||
|`OrderItemSpecId`|Links the line to its item type, which is the Order Item Specification. The item type defines the pricing group and behavior.|Yes|
|`PromotionId`|References the promotion that applies to the line.||
|`QtyModificationReason`|Stores the reason that the sales representative gives for changing the suggested quantity.||
|`RecommendedQuantity`|Stores the quantity that the system suggests for the sales representative to order.||
|`TargetQuantity`|Stores the target quantity for the line.||
