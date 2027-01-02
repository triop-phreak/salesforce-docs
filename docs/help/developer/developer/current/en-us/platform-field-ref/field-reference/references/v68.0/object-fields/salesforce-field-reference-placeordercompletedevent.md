---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76372abab4dca065005ee4adf530a172bbe71bad85352fc16770cede100d71e2
title: PlaceOrderCompletedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-placeordercompletedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-placeordercompletedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f711d89df59b3d3b1798c79ef9872173db6ac7028e244563380a3fa6f7122d33
products:
  - Salesforce Platform
---

# PlaceOrderCompletedEvent

Notifies subscribers of an order being created or updated by invoking the Place Order API or the Place Sales Transaction API. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PlaceOrderCompletedEvent in the *Platform Events Developer Guide* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppUsageTypes`|Application Usage Types|string| |100| | |
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`HasErrors`|Has Errors|boolean| | | | |
|`OrderId`|Order ID|reference| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

