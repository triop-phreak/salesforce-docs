---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4617df2efdd8e42aecae03085d4ff4675556b9c7be6e87f20641046e5fe52472
title: PendingOrdSumProcEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pendingordsumprocevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pendingordsumprocevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 236b3cf61c3729983fea676d949742cb3e695b91657235708762af5781e8d95f
products:
  - Salesforce Platform
---

# PendingOrdSumProcEvent

Notifies subscribers that a PendingOrderSummary record was processed. If the process succeeded, an OrderSummary was created and the PendingOrderSummary can be deleted. Use this event to trigger subscribers such as flows in your order workflow. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PendingOrdSumProcEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|string| |255| | |
|`EventUuid`|Pending Order Summary Processed Event Event UUID|string| |36| | |
|`ExternalReferenceIdentifier`|External Reference Identifier|string| |255| | |
|`IsRetry`|Is Retry|boolean| | | | |
|`IsSuccess`|Is Success|boolean| | | | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`ReplayId`|Pending Order Summary Processed Event Replay ID|string| |1000| | |

