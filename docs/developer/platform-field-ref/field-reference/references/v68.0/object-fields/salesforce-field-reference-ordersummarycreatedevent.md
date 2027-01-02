---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd98fdcb56f9ee5bf2a81e576b147ecdfcf6bdcb5a60f6de5224113ad082a839
title: OrderSummaryCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ordersummarycreatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ordersummarycreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b4ac8ce88ac4f888a46b31c92b9f5cb2b6a62c78b0474d2261dc1307a9dc0ce
products:
  - Salesforce Platform
---

# OrderSummaryCreatedEvent

Notifies subscribers of the creation of an order summary record. Use this event to trigger flows and processes in your order workflow. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrderSummaryCreatedEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Order Summary Created Event Event UUID|string| |36| | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`ReplayId`|Order Summary Created Event Replay ID|string| |1000| | |
|`UserLocale`|User Locale|string| |20| | |

