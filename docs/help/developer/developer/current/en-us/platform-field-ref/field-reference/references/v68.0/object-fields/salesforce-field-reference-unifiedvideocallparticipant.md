---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2492f1d1b48583efdad058d68ba81ae83833e64b10a08cb19d901875c2328fe2
title: UnifiedVideoCallParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedvideocallparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedvideocallparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7c9613bec844323cdf19c4f2ac86142dc055fd712c76bca26eb22415494779a
products:
  - Salesforce Platform
---

# UnifiedVideoCallParticipant

Represents a participant in a video call. This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedVideoCallParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedvideocallparticipant.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityId`|Unified Video Call ID|reference| |18| | |
|`ChannelAddress`|Email Address or Phone Number|string| |255| | |
|`Id`|Unified Video Call Participant ID|id| |18| | |
|`ListenRatio`|Listen Ratio|double| | |18|0|
|`ParticipantType`|Participant Type|picklist| |255| | |
|`PersonId`|Person ID|reference| |18| | |
|`TalkRatio`|Talk Ratio|double| | |18|0|

