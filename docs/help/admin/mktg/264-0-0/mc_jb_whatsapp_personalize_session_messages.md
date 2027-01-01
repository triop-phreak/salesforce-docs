---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ee79b1faa2278d3990738abbdd49e44f6b38f7359a146ec054c2d710bface71
title: Personalize Your WhatsApp Session Messages in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_personalize_session_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_personalize_session_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7bed97caf09e7611c217379ac81c936c99cf219fd1f9b0e6f92e457eaf10974
description: Use Content Builder to create session messages to respond to user-initiated conversations. When a user sends a message to your WhatsApp channel, you can respond without using a template. Session messages are free-form messages and don’t need approval.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Personalize Your WhatsApp Session Messages in Marketing Cloud Engagement

Use Content Builder to create session messages to respond to user-initiated conversations. When a user sends a message to your WhatsApp channel, you can respond without using a template. Session messages are free-form messages and don’t need approval.

1. In Content Builder, click **Create**.
2. In the dropdown, select **Chat Messaging**, and then select **WhatsApp Session Message**.
3. Select the message type from the dropdown.
4. Complete the message body using personalization tags.
    
    A session message can be up to 4,096 characters, including personalization and emoji. Facebook rejects messages that exceed these limits.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note If you’re using an AMPscript string, define it within the personalization fields.
5. To add media, upload a JPG, PNG, PDF, or MP4 file.
    
    You can attach media as a file or public website. For size restrictions, see [WhatsApp Media Attachments in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_media_attachments.htm&release=264.0.0&type=5 "To send a media message with WhatsApp, attach a media file in the message header. The recipient can open and save the attachment independently of the WhatsApp message. For all message types, you can include an image, document, or video file. You can include an audio file only with a session message.").
6. Save your changes.