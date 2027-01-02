---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f211d185796629ace6f3083670d1462dd0434844f4feeb396187a1c240032ed5
title: OrderStatusChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderstatuschangedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderstatuschangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd10f14c3b2b5f18e770a44e46625154480b9eea763a158a237c45c2156dbd7c
products:
  - Salesforce Platform
---

# OrderStatusChangedEvent

Notifies subscribers of changes to the status of an order record. Use this event to trigger flows and processes in your order workflow. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrderStatusChangedEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`NewStatus`|New Status|picklist| |40| | |
|`NewStatusCode`|New Status Category|picklist| |255| | |
|`OldStatus`|Old Status|picklist| |40| | |
|`OldStatusCode`|Old Status Category|picklist| |255| | |
|`OrderId`|Order ID|reference| |18| | |
|`RelatedOrderId`|Related Order ID|reference| |18| | |
|`RelatedOrderType`|Related Order Type|picklist| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

