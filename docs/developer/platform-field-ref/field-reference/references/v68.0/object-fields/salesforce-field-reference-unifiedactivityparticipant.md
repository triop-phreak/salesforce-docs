---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12fa01d38e7e58161d29a9a08f42523a81769846cc92f66fba4fd92297c15b19
title: UnifiedActivityParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedactivityparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedactivityparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f94f93153dae6f13bf548b2c4224dfd93b7909cf6f00d3004788c475c19e337
products:
  - Salesforce Platform
---

# UnifiedActivityParticipant

Represents a participant in an activity. For example, a participant in a voice call is someone who initiated the call or someone who received the call.This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedActivityParticipant](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedactivityparticipant.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityId`|Unified Activity ID|reference| |18| | |
|`ChannelAddress`|Email Address or Phone Number|string| |255| | |
|`Id`|Unified Activity Participant ID|id| |18| | |
|`ParticipantType`|Participant Type|picklist| |255| | |
|`PersonId`|Person ID|reference| |18| | |

