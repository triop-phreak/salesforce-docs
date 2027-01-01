---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae4f9394f533943405816edf30d0fe963436fce877bcc9bcbf8845db1cdefcc9
title: Escalate WhatsApp Conversations to Voice on Unified Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_in_wa.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_in_wa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2fb9ca264249009296ce4a73f1b5018c9bd04b84ac146413ed90aaf1e1a51a7
description: Route inbound WhatsApp conversations to voice calls on Conversational Messaging WhatsApp channels. If you're already using Unified Messaging or if you're migrating from Agentforce Contact Center Digital, you won't lose your escalation path. Activate a voice channel directly from your WhatsApp channel settings, and calls can be routed to Agentforce agents or land in Omni-Channel like any other work item.
products:
  - Cross Cloud
release: "264"
---
# Escalate WhatsApp Conversations to Voice on Unified Messaging Channels

Route inbound WhatsApp conversations to voice calls on Conversational Messaging WhatsApp channels. If you're already using Unified Messaging or if you're migrating from Agentforce Contact Center Digital, you won't lose your escalation path. Activate a voice channel directly from your WhatsApp channel settings, and calls can be routed to Agentforce agents or land in Omni-Channel like any other work item.

**Where:** This change is available in Lightning in with AFCC Digital Unlimited Edition or AFCC Digital Enterprise Edition. Unified WhatsApp is available with Enterprise and Unlimited Editions for Service Cloud; Growth or Advanced Editions Marketing Cloud Next; or Pro+, Corporate+, and Enterprise+ Editions for Marketing Cloud Engagement.

**How:** From your WhatsApp channel detail page, use the Create Voice Channel banner, or activate voice with a single toggle in Messaging Settings. If you had voice enabled on a Digital Engagement WhatsApp channel, disable voice there before migrating the channel to UCP, and then enable voice again once the channel is in UCP. If you're activating voice on a UCP WhatsApp channel for the first time, refresh the connection first to add the voice user to your WhatsApp Business Account, and then create and activate the voice channel.

#### See Also

- [_Salesforce Help_: Set Up and Activate WhatsApp Voice on Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.uwa_with_voice.htm&type=5&language=en_US)