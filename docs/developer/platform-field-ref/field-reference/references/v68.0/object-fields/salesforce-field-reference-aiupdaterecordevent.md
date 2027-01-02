---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a0ca99f6be5fc0a9d167c7ce01e1e842eee7aa7435175cd2e7da81268ff53e7
title: AIUpdateRecordEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiupdaterecordevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiupdaterecordevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01a31e1ff194492b8700aedb57cd4f2f09c25cd17f1b39cb1aab7ed1806e5fae
products:
  - Salesforce Platform
---

# AIUpdateRecordEvent

Notifies subscribers when Einstein Case Classification has generated a case field value prediction and potentially updated a case record. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AIUpdateRecordEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|picklist| |255| | |
|`ErrorMessage`|Error Message|textarea| |4000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`IsUpdated`|Is Updated|boolean| | | | |
|`RecordId`|Record ID|string| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`UpdatedFields`|Updated Fields|complexvalue| | | | |

