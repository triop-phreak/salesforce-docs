---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 235d858e743555df90005bb838aa5800ed617e90180322af6192f6e913ae35c7
title: ConnectApi.ContractInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-contract.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0c91af9a249550a1c55164195befbd6829b6c64fd2836cd02c4e3217c6aba81
products:
  - Salesforce Platform
---

# ConnectApi.ContractInputRepresentation

Input to create and update contract.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`isAutoDocgenRequired`|Boolean|Specifies whether automatic document generation is required or not.|Required|56.0|
|`recordTypeName`|String|Contract record type name.|Optional|56.0|
|`sourceObjectId`|String|Source record ID.|Required|56.0|
|`templateName`|String|Document template name for document generation.|Optional|56.0|

