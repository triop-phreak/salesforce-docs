---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cfd60b9dcc9d0872214f2420b6cb220eb390df955495177f308d1ddc9a3c60e
title: Frequently Asked Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e6ae47eb429f82f85fb623c0a7cb7569ffd8fa9e565588425cb33fafab7e69c
description: Get answers to common questions about setting up and sending Rich Communication Services (RCS) messages in Marketing Cloud Next.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Frequently Asked Questions

Get answers to common questions about setting up and sending Rich Communication Services (RCS) messages in Marketing Cloud Next.

## What kinds of messages can you send with RCS?

- **Rich media:** Images, videos, GIFs, and documents.
- **Branded messages:** Show your brand name and logo directly in the recipient's message thread.
- **Verified sender details:** Native verification indicators that build trust with recipients.
- **Interactive elements:** Quick replies, scrollable suggested actions, and tap-through call-to-action buttons.

## Can you reuse an SMS or WhatsApp message in RCS?

No. You can’t reuse content created for another channel in RCS. Create RCS content separately.

## In which countries is RCS available at launch?

At launch, RCS is available for customers in the United States, United Kingdom, Brazil, Mexico, Germany, France, and India. Support for additional countries is planned over time.

## Which platform includes RCS?

RCS is available in Marketing Cloud Next.

## Is RCS available for Government Cloud?

No. RCS isn’t currently available on the Government Cloud.

## Why does RCS require Data 360?

RCS is built natively on Marketing Cloud Next, which usesData 360 for profile resolution, segmentation, and message delivery. Conversational channels run on the Data 360 infrastructure.

## Can you purchase RCS if you don't already use Data 360?

No. Because RCS relies on Data 360 for customer profile resolution and segmentation, you need Data 360.

## Is a sandbox or trial environment available to test RCS?

A sandbox environment for RCS isn’t currently available.

## Can you change an RCS Agent's type after launch?

No. You can’t change the RCS Agent's type after it’s launched. To use a different type, register and launch a new RCS Agent.

## Can you use your existing SMS short code or long code for RCS?

No. RCS uses RCS Agents rather than short codes or long codes, so you can't carry over existing SMS codes.

## Can you migrate an existing RCS Agent from another provider to Salesforce?

No. There’s no automated migration path for existing RCS Agents. To move to Salesforce, register and verify a new RCS Agent in Marketing Cloud Next through the standard registration and launch process.

## Why does RCS require Digital Engagement or Agentforce Contact Center Digital?

RCS routes inbound conversations to Service or Marketing based on the conversation state. When a conversation is handed off to Service, Digital Engagement or Agentforce Contact Center Digital manages the resulting messaging interactions.

## Can RCS route conversations to a contact center? What is required for two-way messaging?

Yes. RCS can hand off inbound conversations to a contact center through Digital Engagement or Agentforce Contact Center Digital. Two-way messaging requires:

- Digital Engagement or Agentforce Contact Center Digital
- Marketing Cloud Advanced
- Flex Credits

## Do one-way RCS messages require Digital Engagement or Agentforce Contact Center Digital?

No. One-way outbound RCS messages don’t require Digital Engagement or Agentforce Contact Center Digital.

## Can you continue using SMS and MMS in Marketing Cloud Engagement while running RCS in Marketing Cloud Next?

Yes. You can continue sending SMS and MMS in Marketing Cloud Engagement while managing RCS in Marketing Cloud Next. Configure SMS fallback directly within a flow.

## If a recipient's device doesn't support RCS, does the message fall back to SMS? Does fallback consume RCS credits?

You can configure SMS fallback in Flow based on RCS delivery receipts. In a fallback scenario:

- You’re billed only for sent SMS messages.
- Only successful RCS deliveries consume credits, so failed RCS delivery attempts aren’t charged.

## How are RCS message credits consumed?

Each outbound message consumes credits. The number of credits consumed per message depends on the message category and the recipient's country. In select countries, inbound messages also consume credits. Message categories are based on location (domestic or international) and message type. Track credit usage in Digital Wallet on the Salesforce Message Credits—RCS consumption card.

## Besides message credits, what other costs apply to RCS?

Depending on the target country, RCS includes a one-time setup fee and an annual lease fee. Rates vary by country. Refer to the Salesforce Message Credits rate card for details.

## What happens if you use more credits than you own?

Message sends continue even when credit balances run low. Any usage beyond your account entitlement is billed as an overage, and your primary billin contact receives an automated overage invoice.

## How does RCS billing work by message category?

Billing structures vary by region. For more information, see [RCS Billing and Message Types](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_billing_message_types.htm&release=264.0.0&type=5 "Your RCS billing depends on the type of content that you send and how your message is routed. The Usage Type in your rate table shows how the system categorizes each delivered message.").

## Why does RCS billing differ by country?

Billing at domestic or international rates depends on the location of your business entity's registration and the routing of messaging traffic. To qualify for domestic rates, you must have a local business entity registered in the destination country and send messages through an approved local network gateway. If your status changes, billing automatically updates to international rates.

## Does RCS capture engagement data? What metrics are available?

Yes. Engagement metrics such as delivered and read receipts appear in Marketing Performance reports alongside your other communication channels.