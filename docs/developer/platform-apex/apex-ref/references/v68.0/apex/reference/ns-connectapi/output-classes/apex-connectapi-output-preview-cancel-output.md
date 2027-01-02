---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0004fbbc8f047fb16405bd237fbd22943be653817ced20e1d45f98afd9332d9c
title: ConnectApi.PreviewCancelOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-preview-cancel-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-preview-cancel-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 913f43d1fba7cdbc5a00857c9bd6e3be384753e74e86806c26940c55ced06925
products:
  - Salesforce Platform
---

# ConnectApi.PreviewCancelOutputRepresentation

Expected financial values for a proposed cancel action.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeBalances`|[`ConnectApi.​ChangeItem​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|Expected financial values for the proposed cancel action.|48.0|
|`orderSummaryId`|String|ID of the OrderSummary.|48.0|

