---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34c4d055fffc555873fcfb4d22e407950dfa3b7f30474ff5b3832f47ac58f1c1
title: FlowInterviewLogEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowinterviewlogentry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowinterviewlogentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc1b157fc499f0044bb6b10dbb9733a0b88e6ef9b6a569f87abaf2cab28909e8
products:
  - Salesforce Platform
---

# FlowInterviewLogEntry

Represents the log of a specific element that’s executed by a screen flow interview. An interview is an instance of a running or previously run flow. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowInterviewLogEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowinterviewlogentry.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DurationSinceStartInMinutes`|Duration In Minutes Since Flow Start|double| | |18|2|
|`ElementApiName`|Element API Name|string| |80| | |
|`ElementDurationInMinutes`|Element Duration in Minutes|double| | |18|2|
|`ElementLabel`|Element Label|string| |255| | |
|`FlowInterviewLogId`|Flow Interview Log ID|reference| |18| | |
|`Id`|Flow Interview Log Entry ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LogEntryTimestamp`|Log Entry Timestamp|datetime| | | | |
|`LogEntryType`|Log Entry Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

