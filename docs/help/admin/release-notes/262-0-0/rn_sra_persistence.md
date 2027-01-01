---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7da6829ad5f1511e962f8171efb6236f32a2678a20ac53c55cd195e42def2a54
title: Work With Service Assistant After a Messaging Session Ends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sra_persistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_persistence.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 467a081606faeb9ea54bcc878915b216236a07093f9de6a0d3fc7e3d08c8dab5
description: When a messaging session ends, service reps can finish wrap-up tasks such as asking for a session summary, drafting a follow-up email, asking knowledge questions, or getting general help using the agent chat. Service Assistant and the chat box stay available for 24 hours after the session closes, and all interactions are saved to the component feed.
products:
  - Cross Cloud
release: "262"
---
# Work With Service Assistant After a Messaging Session Ends

When a messaging session ends, service reps can finish wrap-up tasks such as asking for a session summary, drafting a follow-up email, asking knowledge questions, or getting general help using the agent chat. Service Assistant and the chat box stay available for 24 hours after the session closes, and all interactions are saved to the component feed.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. This feature requires the Service Planner Add-on and Adaptive Experience Add-on licenses.

**Feature Support:** This change applies to Service Assistant for Messaging.

**When:** This change is available starting August 28, 2026.

**Why:** Previously, the chat box became disabled as soon as a messaging session ended. Now the chat box stays active for 24 hours after the session ends, and Service Assistant remains active so service reps can complete wrap-up actions. Because the messaging session ended, the service plan also ends, and reps no longer receive proactive, step-by-step assistance from Service Assistant. They can still ask Service Assistant knowledge questions, run actions, and get help on demand using the chat.

**How:** This change is on by default and requires no setup.

#### See Also

- [_Salesforce Help_: Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_msg_setup.htm&language=en_US)
- [_Salesforce Help_: Operational Considerations for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&language=en_US)