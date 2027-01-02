---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8988e7b25a5f91aeca72c9e0f7b9362677c313d1b7041a647a4b2074d2b963f7
title: BillingScheduleCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingschedulecreatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingschedulecreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cde76a43a9d00178828465190a20e9e563bfdd0db7970c08054c0e6109475d62
products:
  - Salesforce Platform
---

# BillingScheduleCreatedEvent

Notifies subscribers when the /actions/standardCreateBillingScheduleFromOrderItem request is complete. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BillingScheduleCreatedEvent in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingScheduleCreatedEventDetail`|Billing Schedule Created Event Detail ID|complexvalue| | | | |
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

