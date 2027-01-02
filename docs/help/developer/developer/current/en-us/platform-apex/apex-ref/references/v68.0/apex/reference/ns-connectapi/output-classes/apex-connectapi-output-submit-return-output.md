---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8a8f88cf13a8b41e5c0fbf0ad58d0967b77a06cc598615343145c4e44bb63c2
title: ConnectApi.SubmitReturnOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-submit-return-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-submit-return-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c12acac78d570973e7eee378bef239312dda98f4bc141618ebbbc729015785ed
products:
  - Salesforce Platform
---

# ConnectApi.SubmitReturnOutputRepresentation

ID of the change order created for a return action, and a set of its financial values.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeBalances`|[`ConnectApi.​ChangeItem​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|Financial values resulting from the return.|48.0|
|`changeOrderId`|String|ID of the change order created for the returned order items and shipping charges. Use this change order to create a credit memo.|48.0|
|`feeChangeOrderId`|String|ID of the change order created by returning order items with associated return fees. Use this change order to create an invoice.|57.0|

