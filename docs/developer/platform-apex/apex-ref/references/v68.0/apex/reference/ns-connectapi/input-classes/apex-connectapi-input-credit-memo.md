---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 082552de1620c6838437d16aa14143c9cdf82ad5d09aa72a48d93c121508b23d
title: ConnectApi.CreditMemoInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aa6aedd6c1fc67e8531005d435504db1d3ca2aa2f72d5b6755c35a0bb5ff1f2
products:
  - Salesforce Platform
---

# ConnectApi.CreditMemoInputRepresentation

The credit memo that’s being issued as credit. The specified amount from the credit memo balance is issued as payment credit.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|The amount of the credit memo balance that’s being issued as credit.|Required|65.0|
|`id`|String|The ID of the credit memo.|Required|65.0|

