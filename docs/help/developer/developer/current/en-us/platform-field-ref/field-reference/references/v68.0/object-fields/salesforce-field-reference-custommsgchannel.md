---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80b03e3ca040a7ea89239b4689310d07af1cb85680ded698a5b87437aac70e54
title: CustomMsgChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-custommsgchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-custommsgchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99b46111a3339c761f935b9bb6f1a7322d72e5055a01a0275d62ada547c04165
products:
  - Salesforce Platform
---

# CustomMsgChannel

Represents a custom conversation channel and stores event-driven Messaging settings. Custom conversation channels are implemented for Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS Messaging channels. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CustomMsgChannel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_custommsgchannel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChannelDefinitionId`|Conversation Channel Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventCapabilitiesIsInboundAcknowledgementEnabled`|Admin enabled BYO Inbound Acknowledgements|boolean| | | | |
|`EventCapabilitiesIsProgressIndicatorEnabled`|Admin enabled Bot Progress Indicator|boolean| | | | |
|`EventCapabilitiesIsTypingIndicatorDisabled`|Admin disabled BYO Typing Indicators|boolean| | | | |
|`Id`|Custom Messaging Channel ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

