---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3e56a3fe99d87fe3d1cea47157a04a2ddea68753de4e943ffa01e2f675437e1
title: ConnectApi.TaxEngineLogResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-tax-engine-log-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-engine-log-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eebd0cc4be056d1f782d59131a34a304581bcdba06af5e9acbb6260d11c79f57
products:
  - Salesforce Platform
---

# ConnectApi.TaxEngineLogResponse

Shows the results of the tax calculation request to the tax engine.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`createdDate`|Datetime|The date that the gateway log was created.|55.0|
|`id`|String|ID of the tax engine log record.|55.0|
|`resultCode`|String|Result code sent from the external tax engine. Review the tax engine provider's documentation for more information about the code.|55.0|

