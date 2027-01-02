---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f99e20753cf92f092a229c95dacc482403da6e02e95d9b2b64956c538a743d8
title: ConnectApi.EinsteinPromptRecordCollectionOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-prompt-record-collection-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-record-collection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 426d414b79ddc00650b64871acde9e05c7df6ea861d07d23fabd4b144b11efe5
products:
  - Salesforce Platform
---

# ConnectApi.EinsteinPromptRecordCollectionOutputRepresentation

List of prompt template records.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`hasMoreRecords`|Boolean|Specifies whether the query returned more prompt template records `(true)` or not `(false)`.|62.0|
|`promptRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​EinsteinPrompt​RecordRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-record.md)>|List of prompt template records returned.|62.0|
|`totalPromptRecords`|Integer|Number of prompt template records returned.|62.0|

