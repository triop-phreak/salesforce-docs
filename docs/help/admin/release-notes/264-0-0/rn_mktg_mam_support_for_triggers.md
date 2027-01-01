---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 934e372dd2a8aeb0a458f8f1d9ef347594ffda47070ca5698a384be2d4e5fabe
title: Reach Shoppers with Mobile App Messages for Marketing Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_mam_support_for_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_mam_support_for_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5c365a2022ea871585defd976072213f2be8f207f767144a9e84084da3d571e
description: Send mobile app messages, including push notifications and in-app messages, to shoppers when users qualify for marketing triggers, such as an abandoned shopping cart or price drop.
products:
  - Cross Cloud
release: "264"
---
# Reach Shoppers with Mobile App Messages for Marketing Triggers

Send mobile app messages, including push notifications and in-app messages, to shoppers when users qualify for marketing triggers, such as an abandoned shopping cart or price drop.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**How:** When you configure a trigger, verify that the data model objects (DMOs) for the Mobile App Messaging channel are mapped and select the channel. Then, in the associated automation event-triggered flow, include the Mobile App ID in the trigger event. Next, add the **Send Mobile App Message** or **Send Mobile In-App Message** action to the flow, and select the content and mobile app. Activate the flow to start sending messages.