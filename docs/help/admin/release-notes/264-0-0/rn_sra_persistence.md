---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ab93a2eb20b6cfc919fd701f101ef639bff39469a01ee18830dcb78940a53f1
title: Work with Service Assistant After a Messaging Session or Voice Call Ends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_persistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_persistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d17bd98a95138e8d41db7185e7c70908107493ee9371a2ad344d2d086e6a18a
description: After a messaging session or voice call ends, service reps can finish wrap-up tasks, such as asking for a session or call summary and completing follow-up tasks, in the agent chat. Service Assistant and the agent chat stay available for about 24 hours after the session ends, and all interactions are saved to the component feed. Previously, the agent chat was disabled as soon as the session or call ended.
products:
  - Cross Cloud
release: "264"
---
# Work with Service Assistant After a Messaging Session or Voice Call Ends

After a messaging session or voice call ends, service reps can finish wrap-up tasks, such as asking for a session or call summary and completing follow-up tasks, in the agent chat. Service Assistant and the agent chat stay available for about 24 hours after the session ends, and all interactions are saved to the component feed. Previously, the agent chat was disabled as soon as the session or call ended.

**Where:** This change applies to Service Assistant for Messaging and Voice in Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. This change requires the Service Planner Add-on and Adaptive Experience Add-on licenses.

**When:** This change is available starting December 9, 2026.

**Why:** Because the messaging session or voice call has ended, the service plan also ends, and reps no longer receive proactive, step-by-step assistance from Service Assistant. Reps can still work with Service Assistant in the agent chat to:

- Ask knowledge questions.
- Run actions.
- Get help on demand.

**How:** This change is on by default and requires no setup.

#### See Also

- [_Salesforce Help:_ Work with Dynamic Plans in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&language=en_US)