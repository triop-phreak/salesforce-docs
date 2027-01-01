---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df2c2a659003c11f9408d4ed5cf1df04fb774fefd6a6246903bb138abb42321f
title: Maintain Service for Your Bring Your Own Channel Integration by Migrating Settings Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_messaging_byoc_bitvector.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc_bitvector.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1810755468239e22ddeb412e8d174d4c5c26dd41485cbf5a927e97a3e02dd535
description: To improve the scalability of Bring Your Own Channel messaging services, we implemented changes to event-driven settings fields in the ConversationChannelDefinition and CustomMsgChannel objects. New fields are available in Winter ’26 (API version 65.0), and old fields are removed in Spring ’26 (API version 66.0). These are breaking changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Maintain Service for Your Bring Your Own Channel Integration by Migrating Settings Fields

To improve the scalability of Bring Your Own Channel messaging services, we implemented changes to event-driven settings fields in the ConversationChannelDefinition and CustomMsgChannel objects. New fields are available in Winter ’26 (API version 65.0), and old fields are removed in Spring ’26 (API version 66.0). These are breaking changes.

**Where:** This change applies to Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US).

**Who:** These changes impact partners who create messaging provider integrations for Bring Your Own Channel for Messaging or Bring Your Own Channel for CCaaS and customers who have self-implemented Bring Your Own Channel for Messaging. These changes also impact customers using partner-provided managed packages with removed fields. Customers must update their managed package to one that contains supported fields by Spring ’26.

**How:** Learn more about the removed event-driven settings fields and assess whether your implementation requires updates to migrate to their replacements. Make required changes by Spring ’26, when the fields will be removed.

- For ConversationChannelDefinition, deprecated fields are IsInboundReceiptsEnabled, IsRoutingWorkResultEnabled, and IsTypingIndicatorDisabled.
    - Use EventCapabilitiesIsInboundAcknwOptionExposed instead of IsInboundReceiptsEnabled.
    - Use EventCapabilitiesIsRoutingWorkResultSupported instead of IsRoutingWorkResultEnabled.
    - Use EventCapabilitiesIsTypingIndicatorOptionHidden instead of IsTypingIndicatorDisabled.
- For CustomMsgChannel, deprecated fields are HasInboundReceipts and HasTypingIndicator.
    - Use EventCapabilitiesIsInboundAcknowledgementEnabled instead of HasInboundReceipts.
    - Use EventCapabilitiesIsTypingIndicatorDisabled instead of HasTypingIndicator.

If you don’t make required updates by Spring ’26 or if customers use a managed package version with removed fields starting in Spring ’26, your implementation will break.

#### See Also

- [_Object Reference for the Salesforce Platform:_ ConversationChannelDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationchanneldefinition.htm)
- [_Salesforce Metadata API Developer Guide:_ ConversationChannelDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_conversationchanneldefinition.htm)
- [_Salesforce Tooling API Guide:_ ConversationChannelDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_conversationchanneldefinition.htm)
- [_Object Reference for the Salesforce Platform:_ CustomMsgChannel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_custommsgchannel.htm)
- [_Salesforce Tooling API Guide:_ CustomMsgChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_custommsgchannel.htm)