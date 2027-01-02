---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44b8e0e1c461aa1eace4f92aea40be4416e64f504c7918ef828aaeff240f9734
title: UnifiedVoiceCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedvoicecall.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedvoicecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5abaf9e4b327cef8dcf647886c1b8a42d527e8e255828e135c7ac1e7fc14c76
products:
  - Salesforce Platform
---

# UnifiedVoiceCall

Represents a voice call that is captured or synced from a VoiceCall or Task record. This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedVoiceCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedvoicecall.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityDateTime`|Activity Date and Time|datetime| | | | |
|`ActivitySubType`|Activity Subtype|picklist| |255| | |
|`ActivityType`|Activity Type|picklist| |255| | |
|`CallDurationInSeconds`|Call Duration|int|8| | | |
|`DetailId`|Voice Call ID|reference| |18| | |
|`Id`|Unified Voice Call ID|id| |18| | |
|`InternalEventKey`|Internal Event Key|string| |255| | |
|`IsInsightAvailable`|Insight Available|boolean| | | | |
|`Snippet`|Snippet|string| |255| | |
|`Subject`|Subject|string| |255| | |

