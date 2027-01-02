---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ea9078b8ab44432d8bc4821bced0d4272233cb8ba872b9779627d3550c4feb1
title: UnifiedActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b4f5da156d1be922d7afa5bcd2d6417c908d4d4f5cf7118c94d077c640d6558
products:
  - Salesforce Platform
---

# UnifiedActivity

Represents an activity that is automatically captured from Einstein Activity Capture (EAC) or other activity data, such as calls, manually logged tasks, and emails. This object consists of fields common to all types of activity-related objects such as Event, Task, EmailMessage, VoiceCall, VideoCall, and so on. Available for reports and dashboards in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedActivity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedactivity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityDateTime`|Activity Date and Time|datetime| | | | |
|`ActivitySubType`|Activity Subtype|picklist| |255| | |
|`ActivityType`|Activity Type|picklist| |255| | |
|`DetailId`|Additional Detail ID|reference| |18| | |
|`Id`|Unified Activity ID|id| |18| | |
|`InternalEventKey`|Internal Event Key|string| |255| | |
|`IsInsightAvailable`|Insight Available|boolean| | | | |
|`Snippet`|Snippet|string| |255| | |
|`Subject`|Subject|string| |255| | |

