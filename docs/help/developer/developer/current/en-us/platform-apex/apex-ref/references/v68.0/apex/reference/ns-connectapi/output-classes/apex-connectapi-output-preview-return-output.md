---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f571cee385622888c5cacf9b2e259a3f76feb15f1ff2353562dc09b095c7d40e
title: ConnectApi.PreviewReturnOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-preview-return-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-preview-return-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127a5972c0c4eac2f407adbd28a86ddec638d1d5c4cba1075a8f61d3c8d95867
products:
  - Salesforce Platform
---

# ConnectApi.PreviewReturnOutputRepresentation

Expected financial values for a proposed return action.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeBalances`|[`ConnectApi.​ChangeItem​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|Expected financial values for the proposed return action.|48.0|
|`orderSummaryId`|String|ID of the OrderSummary.|48.0|

