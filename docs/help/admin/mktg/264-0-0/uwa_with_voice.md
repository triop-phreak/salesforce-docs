---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0d77bd8c954ced14aed4afa4b5ae23f0c2de260f12605af06aeb51f40eb8d4a
title: Set Up and Activate WhatsApp Voice on Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_with_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_with_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a4e9291ca7671bfde28e5d1df4a3750a05259a2883eb8a1ce4de7e043074cbf
description: Add voice calling to a WhatsApp channel that uses Unified Messaging so your reps take calls on the same number your customers already message.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up and Activate WhatsApp Voice on Unified Messaging

Add voice calling to a WhatsApp channel that uses Unified Messaging so your reps take calls on the same number your customers already message.

This article applies to:

- Salesforce Voice (Native Telephony)

View supported editions.

## User Permissions Needed

To set up and activate Voice on Unified Messaging:

- Agentforce Contact Center Admin (Salesforce Voice) permission set.

Learn how to view permissions in this permission set.

## Before You Begin

This task applies to:

- a newly created Unified Messaging channel with no existing voice channel
- a WhatsApp channel migrated to Unified Messaging that doesn't already have a WhatsApp Voice channel
- a WhatsApp channel migrated to Unified Messaging that already has an existing WhatsApp Voice channel

Before you begin, sync or provision the WhatsApp Voice Meta app with the Messaging Meta app.

## New Unified Messaging Channel

1. From Setup, use Quick Find to search for and open Communication Channels.
2. Find the channel you want to enable voice for and click to see details. Make sure Unified Messaging is enabled for the channel.
3. If the channel doesn't already have a WhatsApp Voice channel, on the banner, click Get Started. If you don't see this banner, check if the WhatsApp Voice Meta app is synced with the Messaging Meta app.
4. Select a routing configuration (queue or flow) for incoming calls and click Next.
5. Optionally, set up call escalation and click Next.
6. Click Done. You see a Voice tab in the channel details now.
7. Click Activate Voice.
8. Click Activate. The channel is ready to make and receive calls when the voice channel status changes to Active on the Channel Management page.

To turn off voice calling on the channel later, select Deactivate Voice Channel from the dropdown. Deactivating voice doesn't affect WhatsApp messaging on the channel.

## Existing Unified Messaging Channel

1. From Channel Details, click Refresh Connection. This adds the voice user to the Meta app.
2. For Agent and Bot Conversational Support, click Configure.
3. Find the channel you want to enable voice for and click to see details. Make sure Unified Messaging is enabled for the channel.
4. If the channel doesn't already have a WhatsApp Voice channel, on the banner, click Get Started. If you don't see this banner, check if the WhatsApp Voice Meta app is synced with the Messaging Meta app.
5. Select a routing configuration (queue or flow) for incoming calls and click Next.
6. Optionally, set up call escalation and click Next.
7. Click Done. You see a Voice tab in the channel details now.
8. Click Activate Voice.
9. Click Activate. The channel is ready to make and receive calls when the voice channel status changes to Active on the Channel Management page.

To turn off voice calling on the channel later, select Deactivate Voice Channel from the dropdown. Deactivating voice doesn't affect WhatsApp messaging on the channel.