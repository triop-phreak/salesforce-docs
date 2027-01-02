---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c6d6d1a5c9f5c938c705b4e6993f15719b63c27a4b4586b852614effd92b9ff
title: ConnectApi.CancelAllOrderItemsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cancel-all-order-items.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cancel-all-order-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ffa4f8a85e4dec7b3e9679098db8425875cd98a3e8f35b4e3aa1b355e995fdc
products:
  - Salesforce Platform
---

# ConnectApi.CancelAllOrderItemsInputRepresentation

Cancellation of all items in an order.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeItemFees`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ChangeItemFeeWithTaxInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item-fee-with-tax.md)>|List of input data for fees, including taxes, associated with the order items being canceled.|Optional|63.0|
|`excludedItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of items excluded from cancellation.|Optional|63.0|
|`reason`|String|Reason for the cancellation. The value must match one of the picklist values on the Reason field of the Order Product Summary Change object.|Required|63.0|
|`reasonText`|String|Reason text used for the return insights. The value has a max of 255 characters.|Optional|63.0|

