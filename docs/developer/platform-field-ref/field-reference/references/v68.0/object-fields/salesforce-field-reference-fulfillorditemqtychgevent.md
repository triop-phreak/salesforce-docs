---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a1b0e57534b6fa3f0adc389e7223180f40e008e89ebabcc7330c97d1d8fd461
title: FulfillOrdItemQtyChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillorditemqtychgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillorditemqtychgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5abc7c0073f44bb9fcfd73aa5ce0814a645223177b7df88c387bf3a462f8b9b3
products:
  - Salesforce Platform
---

# FulfillOrdItemQtyChgEvent

Notifies subscribers of changes to the quantity of a fulfillment order line item record. Use this event to trigger flows and processes in your order workflow. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillOrdItemQtyChgEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Fulfillment Order Item Quantity Changed Event Event UUID|string| |36| | |
|`FulfillmentOrderLineItemId`|Fulfillment Order Product ID|reference| |18| | |
|`NewQuantity`|New Quantity|double| | |18|0|
|`OldQuantity`|Old Quantity|double| | |18|0|
|`OrderItemSummaryId`|Order Product Summary ID|reference| |18| | |
|`ReplayId`|Fulfillment Order Item Quantity Changed Event Replay ID|string| |1000| | |

