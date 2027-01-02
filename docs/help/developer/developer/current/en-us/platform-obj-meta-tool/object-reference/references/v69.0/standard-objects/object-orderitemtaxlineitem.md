---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abb040831d22e6050c3b54cdaf6d42150a437bf079f990337851f8e93cd9d79f
title: OrderItemTaxLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderitemtaxlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38f9e297a4a92b425f68a61a8b5e9f04516d5701b4c14ba2355a1948fd3b4762
products:
  - Salesforce Platform
---
# OrderItemTaxLineItem

The tax amount that has been applied to an order item.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Orders entities, your org must have a Salesforce Order Management license. Commerce Orders entities are available only in Lightning Experience.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The total amount of the tax line. The value is rounded to the nearest possible amount associated with the currency of the order item.

### CalculationReferenceNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Reference number provided by the tax provider, such as Stripe, in the tax calculation API response.

This field is available in API version 62.0.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Users can add a custom description to the record to provide additional detail.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the tax line.

### OrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the parent order for the order item related to the tax line
- **Relationship name:** Order
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### OrderItemAdjustmentLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order item adjustment line item that the tax line applies to.
- **Relationship name:** OrderItemAdjustmentLineItem
- **Relationship type:** relationship
- **Refers to:** [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html)

### OrderItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The order item that the tax line applies to.
- **Relationship name:** OrderItem
- **Relationship type:** masterdetail
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

### Rate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage value of the tax. Null if the tax is a flat amount.

### ReferenceNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Reference number provided by the tax provider (like Stripe) for each line item in the tax calculation API call. Use this unique ID to revert taxes during cancellation or return of an order.

This field is available in API version 62.0.

### RelatedTaxLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The original order item tax line. Useful for reference in change order scenarios.
- **Relationship name:** RelatedTaxLineItem
- **Relationship type:** relationship
- **Refers to:** [OrderItemTaxLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemtaxlineitem.html)

### TaxEffectiveDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date used to calculate the effective tax rate. This field may require an update to accommodate different buyer time zones.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Shows whether the amount on the tax line is an estimate or the final calculated amount. Doesn’t set a value by default. Users can define automation to set and change the value as needed.
- **Possible values:**
  - **Actual** — Actual
  - **Estimated** — Estimated

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderItemTaxLineItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OrderItemTaxLineItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

