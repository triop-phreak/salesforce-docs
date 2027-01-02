---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ff21a8df55cbb1cf0f4fd131cf5166db35b49b35317e9b1d166e6c698c6da6b
title: Configure Inbound Acknowledgements and Outbound Typing Indicators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-partner/guides/inbound-acknowledgements-typing-indicators.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-partner/guide/inbound-acknowledgements-typing-indicators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4adf75a476c5df76ee0233d2dfe0937c2370ef55590948e7158715ab65af4cd
products:
  - Digital Engagement
---
# Configure Inbound Acknowledgements and Outbound Typing Indicators

Certain acknowledgements and indicators are enabled by default in Bring Your Own Channel for Messaging: typing indicators for reps (reps can see when an end user is typing) and outbound message read and delivery receipts.

Other types require partner setup before admins can enable them: typing indicators for messaging end users (end users can see when a rep is typing) and inbound message acknowledgments. These rely on platform events for Bring Your Own Channel for Messaging channels, so partners and admins can opt in to either, both, or neither based on how they plan to use their platform event allotments.

To show or hide **Show messaging users read and delivered receipts** and **Show agent typing indicator** settings on a channel’s Messaging Settings page, set these fields on the ConversationChannelDefinition record.

- `EventCapabilitiesIsInboundAcknwOptionExposed`:
  - Set this field to `true` to permit the Salesforce admin to opt in to read receipts and delivery receipts for inbound messages.
  - Set this field to `false` to turn off inbound acknowledgments and hide the setting from the Salesforce admin in the Messaging Settings.
  - Default is `false`.
- `EventCapabilitiesIsTypingIndicatorOptionHidden`:
  - Set this field to `false` to permit the Salesforce admin to opt in to typing indicators for outbound messages (messaging end users can see when a rep is typing).
  - Set this field to `true` to turn off typing indicators for outbound messages and hide the setting from the Salesforce admin in the Messaging Settings. Messaging end users won’t be able to see when a rep is typing.
  - Default is `false`.

When a Salesforce admin selects **Show agent typing indicator** or **Show messaging users read and delivered receipts**, it takes up to an hour for these typing indicators or read and delivery receipts to be active on a Messaging channel.

**See Also**

- _Object Reference for the Salesforce Platform_: [ConversationChannelDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationchanneldefinition.htm)

