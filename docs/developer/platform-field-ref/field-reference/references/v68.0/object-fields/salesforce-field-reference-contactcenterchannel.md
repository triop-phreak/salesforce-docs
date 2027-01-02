---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7847164859ea7170d393151359ee7e511037e805dec9613677ba25642f8d329f
title: ContactCenterChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contactcenterchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contactcenterchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e74f74196378a762f6b62204c1a857a906ad85645dc66c01cd9796c2e7c76ea
products:
  - Salesforce Platform
---

# ContactCenterChannel

Represents a junction object that relates a Bring Your Own Channel for Contact Center as a Service (CCaaS) messaging channel to a CallCenter object for Bring Your Own Channel for CCaaS. This object also represents the routing details for a voicemail configuration and routing information for callback requests. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContactCenterChannel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactcenterchannel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChannelId`|Messaging Channel ID|reference| |18| | |
|`ContactCenterId`|Call Center ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Contact Center Channel ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VoicemailFallbackQueueId`|Queue ID|reference| |18| | |
|`VoicemailHandler`|Voicemail handler|picklist| |255| | |

