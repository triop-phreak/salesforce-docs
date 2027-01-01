---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b5b3aa5b2f31cb2a78b57b7ede44e185b55e1adb3cec1b41602ae9554b46d4d
title: Conversational Email in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_conversational_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_conversational_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1ec401e09354663df2c0c3598f709e1c72f650d270ba5adf354dfc3d82cf333
description: Conversational Email enables two-way email engagement directly from Marketing Cloud Next. Instead of sending one-way broadcast emails, you can configure messages that support replies.
products:
  - Marketing
release: "264"
---
# Conversational Email in Marketing Cloud Next

Conversational Email enables two-way email engagement directly from Marketing Cloud Next. Instead of sending one-way broadcast emails, you can configure messages that support replies.

Conversational Email integrates with Agentforce, Digital Engagement, and Data 360. The system analyzes replies to determine intent and can trigger flows, route conversations to Agentforce agents or human reps, and update data in real time. The entire interaction stays contextual, compliant, and unified.

For information about setting up Conversational Email, see [Implement Conversational Email](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_conversation.htm&type=5&language=en_US).

To review replies and conversations after you send two-way campaign messages, see [Track Conversational Campaign Engagement with Conversation Insights](https://help.salesforce.com/s/articleView?id=mktg.mktg_conversation_insights.htm&release=264.0.0&type=5 "Conversation Insights shows how recipients reply to two-way campaign messages across Email, SMS, WhatsApp, and Rich Communication Services (RCS). Review the unique reply rate against deliveries and the number of conversations the campaign started.").

## Common Use Cases

You can use Conversational Email through the entire customer lifecycle to turn passive notifications into interactive experiences. Here are some common examples:

- Drive Event Registrations: Enable invitees to confirm attendance and provide preferences by replying to the email.
- Recover Abandoned Carts: Allow your customers to reply with product or shipping questions before completing a purchase.
- Personalize Post-Purchase Journeys: Guide customers through setup or provide support during the first 30 days after purchase.
- Enhance Transactional Emails: Enable recipients to respond to shipping or billing notifications to request assistance.
- Service Scheduling: Allow your customers to select a date and time for maintenance through an email reply.
- Order Management: Enable customers to initiate returns or request tracking information through a reply.
- Loyalty Engagement: Send personalized offers and allow members to redeem loyalty points through conversational interactions.
- Product Recommendations: Provide tailored recommendations based on recent purchase history.
- Account Engagement: Allow account teams to manage replenishment or restocking through structured email replies.

## Example: Subscription Re-Engagement

This use case describes a 30-day inactivity re-engagement campaign using Conversational Email. The process includes these actions:

- A re-engagement campaign sends an email asking recipients to reply with any issues they’re facing.
- If a recipient describes a technical hurdle, the Agentforce Service Agent identifies the intent and replies within the same thread.
- The agent provides a resolution within the same thread and updates the end-user's status to Active.
- If the issue requires more support, the system routes the conversation to a human rep.

Resolving issues directly in the email thread improves the overall customer experience. You also benefit from faster resolution times, higher win-back rates, and fewer support cases.