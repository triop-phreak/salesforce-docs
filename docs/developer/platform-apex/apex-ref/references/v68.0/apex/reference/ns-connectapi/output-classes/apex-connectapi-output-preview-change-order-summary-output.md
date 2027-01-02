---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c50544951678a62e3deb994f71f9b2b38e84d5e6406ac00465f2433345c70f1c
title: ConnectApi.PreviewChangeOrderSummaryOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-preview-change-order-summary-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-preview-change-order-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f60df7619a7a63e647daa52cf89a71809641eb2e1c6521f36f0b319ee924e3eb
products:
  - Salesforce Platform
---

# ConnectApi.PreviewChangeOrderSummaryOutputRepresentation

Expected financial values for a proposed change order summary action.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeBalances`|[`ConnectApi.​ChangeItem​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|The expected financial values for the proposed change Order Summary action.|66.0|
|`orderSummaryId`|String|The ID of the OrderSummary.|66.0|

