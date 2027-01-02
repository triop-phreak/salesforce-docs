---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d112b1bd0718364c411c867436b5f761ebda182d82ad8ece3d25ac351546523
title: OrderSumStatusChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ordersumstatuschangedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ordersumstatuschangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8c7d58001c6fb1add7c8ce4f6cf1d94d94a8881a8396e8e6ec710f01ad1a6f8
products:
  - Salesforce Platform
---

# OrderSumStatusChangedEvent

Notifies subscribers of changes to the status of an order summary record. Use this event to trigger subscribers such as flows in your order workflow. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrderSumStatusChangedEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Order Summary Status Changed Event Event UUID|string| |36| | |
|`NewStatus`|New Status|picklist| |40| | |
|`OldStatus`|Old Status|picklist| |40| | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`ReplayId`|Order Summary Status Changed Event Replay Id|string| |1000| | |

