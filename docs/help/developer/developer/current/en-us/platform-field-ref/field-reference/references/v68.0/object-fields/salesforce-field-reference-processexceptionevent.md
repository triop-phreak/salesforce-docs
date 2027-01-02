---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e45ee1d69ae127b7b7162bb591a2aa5446c32a758e95cb978e5016a969b6a0e
title: ProcessExceptionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processexceptionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processexceptionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1814e4f2522ee4e9a391afc5e519b2135c6103334ea12040ea56b9dc7e5ca0b
products:
  - Salesforce Platform
---

# ProcessExceptionEvent

Notifies subscribers of errors that occur during payment processing (capture, apply, and refund) on an order summary. Use this event to trigger subscribers such as flows in your order workflow. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProcessExceptionEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`AttachedToId`|Attached To ID|reference| |18| | |
|`BackgroundOperationId`|Background Operation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |2000| | |
|`EventUuid`|Process Exception Event Event UUID|string| |36| | |
|`ExceptionType`|Exception Type|picklist| |40| | |
|`ExternalReference`|External Reference|string| |255| | |
|`GroupById`|Group By ID|reference| |18| | |
|`Message`|Message|string| |255| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`ReplayId`|Process Exception Event Replay ID|string| |1000| | |
|`Severity`|Severity|picklist| |40| | |

