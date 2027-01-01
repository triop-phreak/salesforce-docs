---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c30c14b01b734f2a517f01c326ad3162d0eb98e953bda2e2aeb17b8ac40abc5
title: Interact with Agentforce Using WhatsApp Voice Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_whatsapp_voice_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_whatsapp_voice_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8ae610b2bbf23a7c7cde08bc1732c42e4cca05dd3c4df62a2464ed3efb6afe9
description: WhatsApp users can now send voice messages to your Agentforce agent on WhatsApp instead of typing. WhatsApp users can switch between voice and text within the same conversation. Agentforce replies in whichever format the WhatsApp user used, voice for voice, text for text.
products:
  - Cross Cloud
release: "264"
---
# Interact with Agentforce Using WhatsApp Voice Messages

WhatsApp users can now send voice messages to your Agentforce agent on WhatsApp instead of typing. WhatsApp users can switch between voice and text within the same conversation. Agentforce replies in whichever format the WhatsApp user used, voice for voice, text for text.

**Where:** This feature applies to WhatsApp Messaging for Agentforce in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This feature is available starting the week of August 31, 2026.

**How:** Create your agent in Agentforce Builder and add the Messaging connection to your agent. Once added, the connection includes the `messaging_audio` block by default in its response formats and response actions list, so no additional setup is required to enable voice message replies.

#### See Also

- [_Salesforce Help_: Set Up Voice Replies for WhatsApp](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_voice_setup.htm&type=5&language=en_US)