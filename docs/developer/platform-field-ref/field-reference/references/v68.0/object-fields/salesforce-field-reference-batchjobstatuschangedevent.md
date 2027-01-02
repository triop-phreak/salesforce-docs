---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8b2c8075db7a16f489ff9375432555093b972f489aa59cb8f50e6e281db8775
title: BatchJobStatusChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-batchjobstatuschangedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-batchjobstatuschangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 704bedca328c38230a55a88ed0af13920255b3c385777df681b1168487f291dd
products:
  - Salesforce Platform
---

# BatchJobStatusChangedEvent

Notifies subscribers of when a batch job is completed in a flow. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BatchJobStatusChangedEvent in the *Industries Shared Features Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchJob`|Batch Job|string| |20| | |
|`BatchJobDefinition`|Batch Job Definition|string| |20| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |

