---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e11f9fc2478db90c8b46c48bed23a6f58afeb5006659d45855b7c6dd196b398
title: FulfillmentOrderItemAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-fulfillmentorderitemadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderitemadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe8cd4c96759266092b6735c046d0b2dbbc8afbd31372cd9f05e79f111ec9c96
products:
  - Salesforce Platform
---
# FulfillmentOrderItemAdjustment

Represents a price adjustment on a FulfillmentOrderLineItem. Corresponds to an OrderItemAdjustmentLineSummary associated with the corresponding OrderItemSummary.

This object is used for calculations and doesn’t have a default record page.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** Amount, not including tax, of the adjustment.

### CampaignName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Campaign associated with the adjustment.

### CouponName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Coupon associated with the adjustment.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Text description of the adjustment.

### FulfillmentOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the FulfillmentOrder associated with the FulfillmentOrderLineItem to which the adjustment applies.
- **Relationship name:** FulfillmentOrder
- **Relationship type:** relationship
- **Refers to:** [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html)

### FulfillmentOrderItemAdjustmentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the FulfillmentOrderLineItemAdjustment.

### FulfillmentOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the FulfillmentOrderLineItem to which this adjustment applies.
- **Relationship name:** FulfillmentOrderLineItem
- **Relationship type:** masterdetail
- **Refers to:** [FulfillmentOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderlineitem.html)

### OrderItemAdjustLineSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the OrderItemAdjustmentLineSummary associated with the adjustment.
- **Relationship name:** OrderItemAdjustLineSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemAdjustmentLineSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlinesummary.html)

### PromotionName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Promotion associated with the adjustment.

### TotalAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total amount of the adjustment, inclusive of tax. This amount is equal to Amount + TotalTaxAmount.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the Amount.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulfillmentOrderItemAdjustmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

