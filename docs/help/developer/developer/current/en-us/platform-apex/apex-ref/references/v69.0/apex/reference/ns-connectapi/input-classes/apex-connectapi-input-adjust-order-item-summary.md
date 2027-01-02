---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1af90cecb2d72d999ef4bde3161a2c7d607f3374936b0ff6ad7a151ee71217b
title: ConnectApi.AdjustOrderItemSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-adjust-order-item-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-adjust-order-item-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42702a4ad23202b7ce6850f54d10822966d649cc7638bde7bbdbd749f7eed61f
products:
  - Salesforce Platform
---

# ConnectApi.AdjustOrderItemSummaryInputRepresentation

Price adjustments to order item summaries that together make up a price adjustment to an order, with options for adjusting items in the process of being fulfilled.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`adjustItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AdjustItemInput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-adjust-item.md)>|List of price adjustments to order item summaries.|Required|49.0|
|`allocatedItems​ChangeOrderType`|String|Process to use for order item summary quantities that are currently being fulfilled, defined as `QuantityAllocated` - `QuantityFulfilled`. Values are:<ul><li>`Disallowed`—When distributing the adjustment, ignore any quantities being fulfilled. If an order item summary’s entire quantity is being fulfilled, return an error. This is the default value.</li><li>`InFulfillment`—When distributing the adjustment, include quantities being fulfilled. Create a separate change order for the adjustments made to those quantities.</li><li>`PreFulfillment`—When distributing the adjustment, include quantities being fulfilled. Include the adjustments made to those quantities in the change order for pre-fulfillment quantity adjustments.</li></ul>|Optional|55.0|
|individualLineItemTaxAdjustments|Boolean|Specifies whether to create multiple lines for each tax adjustment or one line with all tax adjustments. The default value is false.|Optional|59.0|

