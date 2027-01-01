---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ed368b041722cd7f0b1b405da21fa46c94f6706aea6396a520c2a955f408acc
title: Respond Faster and More Accurately to Customers with Service Replies in Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_msg_sr.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_sr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8129fc2f35253b65e84d498eb28a42b9c5e882ee4b74f583c6cef74049bb93e2
description: Quickly respond to customer messages during a messaging session with Service Replies in Service Assistant. Service Assistant now supports service replies, allowing reps to reply to customers even faster. By automatically surfacing context-aware responses grounded in the conversation and your knowledge base, Service Assistant displays each reply alongside the service plan steps. This provides service reps with a more comprehensive resolution workflow directly, eliminating the need to switch to a separate Service Replies component.
products:
  - Cross Cloud
release: "264"
---
# Respond Faster and More Accurately to Customers with Service Replies in Service Assistant

Quickly respond to customer messages during a messaging session with Service Replies in Service Assistant. Service Assistant now supports service replies, allowing reps to reply to customers even faster. By automatically surfacing context-aware responses grounded in the conversation and your knowledge base, Service Assistant displays each reply alongside the service plan steps. This provides service reps with a more comprehensive resolution workflow directly, eliminating the need to switch to a separate Service Replies component.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature Support**: This feature is supported in Service Assistant for Messaging.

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
- To surface service replies in the Service Assistant component, the ServicePlanner User (agent user) requires these permission sets.
    - Service Replies User
    - Prompt Template User

**How:** Complete the Service Assistant for Messaging setup and Service Replies for Chat setup. Then, in the Service Replies Setup page, turn on Service Replies for Service Assistant. Afterward, replies are generated in the component after the first message.

![Service Assistant for Messaging](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_msg_sr.png)

#### See Also

- [_Salesforce Help_: Set Up Service Replies for Chat](https://help.salesforce.com/s/articleView?id=reply_recs_generative_ai_chat_set_up.htm&language=en_US)
- [_Salesforce Help_: Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr.htm&language=en_US)
- [_Salesforce Help_: Set Up Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr_setup.htm&language=en_US)