---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae63974300487800bdbe0d67a6ef65ba9f04ca0a8d98397d9af13fcc8ed759c9
title: UnifiedVideoCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedvideocall.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedvideocall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d36d1a3d94dfd88eb255177589f88ebb11ed49c89035ca43d717b4fec7e69115
products:
  - Salesforce Platform
---

# UnifiedVideoCall

Represents a video call that is captured or synced from the VideoCall or Task record. This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedVideoCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedvideocall.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityDateTime`|Activity Date and Time|datetime| | | | |
|`ActivitySubType`|Activity Subtype|picklist| |255| | |
|`ActivityType`|Activity Type|picklist| |255| | |
|`CallDurationInSeconds`|Call Duration|int|8| | | |
|`DetailId`|Video Call ID|reference| |18| | |
|`Id`|Unified Video Call ID|id| |18| | |
|`InternalEventKey`|Internal Event Key|string| |255| | |
|`IsInsightAvailable`|Insight Available|boolean| | | | |
|`Snippet`|Snippet|string| |255| | |
|`Subject`|Subject|string| |255| | |

