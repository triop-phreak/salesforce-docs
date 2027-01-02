---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e36a1bdb386acd551bd377a874b81cfb43fcfd1aaffcc123da8c04345a42eb7a
title: UnifiedVoiceCallParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedvoicecallparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedvoicecallparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cbfd4a8163d975bbccc18bfd9bbcdb63368bea5c5826365bb04d9b32cddb8ca
products:
  - Salesforce Platform
---

# UnifiedVoiceCallParticipant

Represents a participant in a voice call. This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedVoiceCallParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedvoicecallparticipant.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityId`|Unified Voice Call ID|reference| |18| | |
|`ChannelAddress`|Email Address or Phone Number|string| |255| | |
|`Id`|Unified Voice Call Participant ID|id| |18| | |
|`ListenRatio`|Listen Ratio|double| | |18|0|
|`ParticipantType`|Participant Type|picklist| |255| | |
|`PersonId`|Person ID|reference| |18| | |
|`TalkRatio`|Talk Ratio|double| | |18|0|

