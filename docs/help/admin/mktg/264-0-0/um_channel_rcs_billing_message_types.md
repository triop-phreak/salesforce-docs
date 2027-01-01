---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49254b6a8dcd830749ee589037593ea1f9250bab67bb696b6286dc556b68818f
title: RCS Billing and Message Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_billing_message_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_billing_message_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c5288fe525358ce83c6c0d424140d161c736701bcbf0842b3087b6a2263132
description: Your RCS billing depends on the type of content that you send and how your message is routed. The Usage Type in your rate table shows how the system categorizes each delivered message.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# RCS Billing and Message Types

Your RCS billing depends on the type of content that you send and how your message is routed. The Usage Type in your rate table shows how the system categorizes each delivered message.

## Message Types

Outside the United States, carriers group messages into two simple categories based on their length and content.

 
| Usage Type | What It Includes |
| --- | --- |
| Basic | Text-only messages of 160 characters or fewer. These can include a link preview. |
| Single | Any message with media (like images, videos, carousels, or PDFs), interactive buttons, or plain text that goes over 160 characters. |
| Conversational | Any message exchanged between the business and their customer within 24 hours. |

## Message Types for United States

U.S. mobile carriers use a different billing model. They bill your messages based on the specific features you include.

 
| Usage Type | What It Includes |
| --- | --- |
| RichMessage | Messages that contain only text, suggested quick replies, or basic actions (like a button to call a number or open a website). Carriers bill these in segments of 160 characters each. |
| RichMediaMessage | Messages that include cards, carousels, file attachments (images/videos), or advanced actions (like location sharing or calendar events). Carriers bill these as a single flat-rate event, no matter how long the text is. |

## Domestic vs. International Routing

Carriers charge different rates depending on where your business is legally registered and how your traffic enters the phone network.

**Domestic Rates:** To get domestic rates, you must register a local business entity in the destination country and send messages through an approved local network gateway.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note Mobile carriers decide domestic eligibility. If a carrier changes your status, your billing automatically shifts to international rates.

**International Rates:** If you don’t have a registered local business in the destination country, or if your messages are routed through international networks, international rates apply.

## Where Routing Rates Matter

For most countries, domestic and international costs are the same. They appear separately in your billing panel so your statements stay accurate if carriers change their rules later.

However, India and Mexico charge different prices for domestic and international traffic. In these countries, carriers strictly check whether your business has a local legal registration before applying the lower domestic rate.

#### See Also

- [Billing Considerations for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_credit_usage.htm&release=264.0.0&type=5 "When you send a message, Unified Messaging uses both messaging services and Data 360 services. In addition to Salesforce Message Credits, these activities also consume Data 360 credits.")