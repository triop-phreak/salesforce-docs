---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef62d2ad444bbc7122baddf56896d6f1dde3e3fa56fdd0f27b19bad46c616ea2
title: BillSchdCreatedEventDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billschdcreatedeventdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billschdcreatedeventdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2b1c63bb8c82ce959522893548170a239e2b0c762dd43f83a64b5c34fac4b6d
products:
  - Salesforce Platform
---

# BillSchdCreatedEventDetail

Contains information about each order item in the /actions/standardCreateBillingScheduleFromOrderItem request and any errors that occurred while processing the request. This object is included in an `BillingScheduleCreatedEvent` message. You can't subscribe to `BillSchdCreatedEventDetail` directly. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BillSchdCreatedEventDetail in the *Billing Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingScheduleId`|Billing Schedule ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|string| |1000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`IsSuccess`|Success|boolean| | | | |
|`OrderItemId`|Order Product ID|reference| |18| | |

