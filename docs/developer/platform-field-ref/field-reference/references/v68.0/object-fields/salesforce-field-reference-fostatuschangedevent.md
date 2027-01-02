---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecdfa069e6410437c5b427d352d0fe011d5b3d137a26aba190901c8f9c5dcaad
title: FOStatusChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fostatuschangedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fostatuschangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75571396aa7ecae7b8206c58b03fbd13bab43f4f49e9a1da32fb34352ab288ef
products:
  - Salesforce Platform
---

# FOStatusChangedEvent

Notifies subscribers of changes to the status of a fulfillment order record. Use this event to trigger flows and processes in your order workflow. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FOStatusChangedEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Fulfillment Order Status Changed Event Event UUID|string| |36| | |
|`FulfillmentOrderId`|Fulfillment Order ID|reference| |18| | |
|`NewStatus`|New Status|picklist| |40| | |
|`NewStatusCategory`|New Status Category|picklist| |255| | |
|`OldStatus`|Old Status|picklist| |40| | |
|`OldStatusCategory`|Old Status Category|picklist| |255| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`ReplayId`|Fulfillment Order Status Changed Event Replay ID|string| |1000| | |

