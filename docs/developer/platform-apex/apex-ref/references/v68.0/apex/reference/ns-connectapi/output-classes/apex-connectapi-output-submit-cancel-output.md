---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a13fa8448af9ae33916cb01811051662eeb31cbdad478250cbb05efcf65729e
title: ConnectApi.SubmitCancelOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-submit-cancel-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-submit-cancel-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92f0f7ac25ca6d8f747a1e53e486c9c48995528f7fd69fdde0b14a937bdd2c69
products:
  - Salesforce Platform
---

# ConnectApi.SubmitCancelOutputRepresentation

ID of the change order created for a cancel action, and a set of its financial values.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeBalances`|[`ConnectApi.​ChangeItem​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|Financial values resulting from the cancel.|48.0|
|`changeOrderId`|String|ID of the change order created for the canceled order items and shipping charges. Use this change order to create a credit memo.|48.0|
|`feeChangeOrderId`|String|ID of the change order created by canceling order items with associated cancel fees. Use this change order to create an invoice.|57.0|

