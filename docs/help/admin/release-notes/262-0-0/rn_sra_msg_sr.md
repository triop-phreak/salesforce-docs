---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd8abf79aa0437a2416d6898b2be3ce95416c0b480639c65e099b6564aa94ce1
title: Respond Faster and More Accurately to Customers with Service Replies in Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sra_msg_sr.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_sr.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05725442ab601c044d9c6cbd01996509ce5b42f3b89822d4a4df4ab96594d2e9
description: Quickly respond to customer messages during a messaging session with Service Replies in Service Assistant. Service Assistant now supports service replies, allowing reps to reply to customers even faster. By automatically surfacing context-aware responses grounded in the conversation and your knowledge base, Service Assistant displays each reply alongside the service plan steps. This provides service reps with a more comprehensive resolution workflow directly, eliminating the need to switch to a separate Service Replies component.
products:
  - Cross Cloud
release: "262"
---
# Respond Faster and More Accurately to Customers with Service Replies in Service Assistant

Quickly respond to customer messages during a messaging session with Service Replies in Service Assistant. Service Assistant now supports service replies, allowing reps to reply to customers even faster. By automatically surfacing context-aware responses grounded in the conversation and your knowledge base, Service Assistant displays each reply alongside the service plan steps. This provides service reps with a more comprehensive resolution workflow directly, eliminating the need to switch to a separate Service Replies component.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature Support**: This feature is supported in Service Assistant for Messaging with Enhanced Chat, Facebook, and WhatsApp channels.

**When:** This feature is available starting July 21, 2026.

**Who:**

- To set up Service Replies for Service Assistant, Salesforce admins need these permissions.
    - Service Planner Builder
    - Service Replies User
    - Prompt Template Manager
    - Data Cloud Architect (only required if grounding replies with a data library)

- To use Service Replies for Service Assistant, service reps need these permission sets.
    - Service Planner User
    - Service Replies User

**How:** Service Replies is available for setup without completing the full Service Assistant setup, including creating a Service Assistant agent. The only Service Assistant-specific setup required to access Service Replies in Service Assistant is to turn on Service Assistant for Messaging from the Customize Experience by Object section on the Service Assistant setup page, and then add the Service Assistant component to the record page. Afterward, complete the Service Replies for Chat setup, and turn on Service Replies for Service Assistant on the Service Replies setup page. Replies are then generated in the component after the first message.

![Service Assistant for Messaging](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_sra_msg_sr.png)

#### See Also

- [_Salesforce Help_: Set Up Service Replies for Chat](https://help.salesforce.com/s/articleView?id=reply_recs_generative_ai_chat_set_up.htm&language=en_US)
- [_Salesforce Help_: Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr.htm&language=en_US)
- [_Salesforce Help_: Set Up Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr_setup.htm&language=en_US)