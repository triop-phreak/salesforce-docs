---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0555a6b05f66a0684b779bc109e8f70ce90c0cb2161fbf67fd161a494d072ecd
title: AiJobRunStatusEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aijobrunstatusevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aijobrunstatusevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3666ab2058c7413d55a484374ce110987fd3b740c1233ea7bffbae1e218409dd
products:
  - Salesforce Platform
---

# AiJobRunStatusEvent

Notifies subscribers when an AiJobRun object changes status to InProgress, Completed, or Failed. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AiJobRunStatusEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiJobRunIdentifier`|AI Job Run|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|EventUuid|string| |36| | |
|`JobType`|JobType|picklist| |255| | |
|`ReplayId`|ReplayId|string| |1000| | |
|`Status`|Status|picklist| |255| | |
|`Target`|Target|string| |255| | |

