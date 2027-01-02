---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91f593bfe9515617d2170ada19cce0a67a3f0ff1eb9b0e49d4f51365b13ddb6a
title: ConnectApi.EinsteinPromptRecordRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-prompt-record.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8fdc620c594c17acf8f62326f9dfaef0baa7e326559478e30bfb8217d2785eb
products:
  - Salesforce Platform
---

# ConnectApi.EinsteinPromptRecordRepresentation

Prompt template record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API name of the prompt template record.|62.0|
|`childRelationships`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​EinsteinPrompt​RecordRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-record.md)>|Map of prompt template name and prompt template records that are versions of the prompt template.|62.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​EinsteinPrompt​RecordField​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-record-field.md)>|Map of field name and prompt template record fields.|62.0|
|`id`|String|ID of the prompt template record.|62.0|
|`isStandard`|Boolean|Specifies whether the prompt template record is a standard prompt template `(true)` or user-created prompt template `(false)`.|62.0|

