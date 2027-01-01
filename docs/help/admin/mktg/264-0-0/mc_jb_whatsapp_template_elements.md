---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38ff4761522a4d02c89dc714269c8e8315a148a97e50f43875f18cad2545660d
title: WhatsApp Template Message Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_template_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_template_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0905f4394271231cfe5de3b6ae01452c7a1472727e9cd0685c6d08459807db2e
description: You can include these elements in your template message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# WhatsApp Template Message Elements

You can include these elements in your template message.

## Header

The header appears at the top of your message. Make your content stand out by placing it in the header section. In addition to text, you can include an image, document, or video file in the header.

See [WhatsApp Media Attachments in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_media_attachments.htm&release=264.0.0&type=5 "To send a media message with WhatsApp, attach a media file in the message header. The recipient can open and save the attachment independently of the WhatsApp message. For all message types, you can include an image, document, or video file. You can include an audio file only with a session message.").

## Body

The body is the main section of your message. In addition to text, you can include variables and emoji to personalize your message. You can also add data available in Engagement Data Extension to individualize your conversation.

When including variables, personalization fields {{1}}, {{2}}, {{3}}, and {{4}} are automatically added to the body of your message. These fields use AMPscript strings and personalization tags and map to Data Extension columns after your template is approved.

## Footer

The footer appears after the message body. Include copy that complements your main template message, such as an opt-out message. An opt-out message ensures that your customers have a way to leave your channel whenever they want. It also discourages users from blocking or reporting your business when they don’t want to receive more messages from you, which ensures a higher-quality rating for your business.

## Buttons

Include buttons in your message to increase engagement with your campaigns. Marketing Cloud Engagement supports two button types: Call to Action and Quick Reply. A template message can include only one button type.

A Call to Action button invites a customer to perform an action outside of WhatsApp, such as calling a phone number or visiting a website. You can have one Call Phone Number button and one Visit Website button per template message. The Visit Website button can be static or dynamic.

A Quick Reply button encourages a customer to reply to your message. For example, if you send a template message asking your customer if they want to learn more about a special offer, you can include Yes and No buttons. You can have up to three Quick Reply buttons per template message.