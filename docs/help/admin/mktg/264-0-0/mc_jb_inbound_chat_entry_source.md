---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3191b4841b8e25848a33dd14d3846ee71f83327079b34454d67a38db352ca1d7
title: Inbound Chat Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_inbound_chat_entry_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_inbound_chat_entry_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53aebbe2111a88b8a20c9c18a63b131bb149a3a96a5fe144092105651f70d671
description: You can use the Inbound Chat entry source in Journey Builder to admit contacts who send one of the keywords that you selected to your app channel.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Inbound Chat Message

You can use the Inbound Chat entry source in Journey Builder to admit contacts who send one of the keywords that you selected to your app channel.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important To use this entry source, create a chat integration business account through the chat messaging setup app.

You can use the same keyword as an entry source and a valid chat response. If a contact sends the keyword while they are in a Wait Until Chat Response activity, the contact advances to the next activity in that journey. The keyword is ignored by any other journey listening for that keyword as a source of entry.

- **[Configure the Inbound Chat Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_chat_entry_source.htm&release=264.0.0&type=5)**  
    Follow these steps to configure the Inbound Chat entry source in Journey Builder.

#### See Also

- [Create a WhatsApp Session Transfer Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_session_transfer_activity.htm&release=264.0.0&type=5 "Transfer a WhatsApp conversation initiated in a Marketing Cloud Engagement interaction to a Service Cloud interaction. The information passed as part of the transfer includes conversation history, journey data, the recipient’s WhatsApp number, and the cross-cloud WhatsApp phone number.")