---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7831b02fbcf0d766d2c55c3779d0b32ca974cd7fdf350ea19f8b5c533bfbc65
title: Control When Customers See the Enhanced Chat v2 Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_ecv2_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_ecv2_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d06f11f61a1e3079d7b69903a0f470da4b0bd0d00a3b9f5fd7058ef373ee5fd
description: Improve response times and prevent abandoned conversations by showing the chat button only when service reps or agents are available. When you turn on Agent Availability, Enhanced Chat v2 hides the chat button based on your reps’ availability, your channel’s fallback queue limit, and your business hours. Previously, customers saw the chat button no matter how many reps were online or how many chats were in the queue.
products:
  - Cross Cloud
release: "264"
---
# Control When Customers See the Enhanced Chat v2 Button

Improve response times and prevent abandoned conversations by showing the chat button only when service reps or agents are available. When you turn on Agent Availability, Enhanced Chat v2 hides the chat button based on your reps’ availability, your channel’s fallback queue limit, and your business hours. Previously, customers saw the chat button no matter how many reps were online or how many chats were in the queue.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 30, 2026.

**How:** On the Messaging Settings Setup page, click ![menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/agentforce_builder_menu_icon.png) next to your Enhanced Chat v2 channel’s name, and then select **Edit**. In the Chat Button Visibility section, turn on Agent Availability. Define a queue limit for each service rep or for all online reps.

#### See Also

- [_Salesforce Help_: Compare Enhanced Chat v1 to Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_feature_comparison.htm&type=5&language=en_US)