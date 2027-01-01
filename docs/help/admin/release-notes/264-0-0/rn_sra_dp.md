---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17827c3986d36b2a129d8b1d8c6fb65bb384150645dbd027a591226dd2f025a6
title: Get Real-Time Issue Resolution with Dynamic Service Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_dp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_dp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcadea5074b8a1d0bded5fa03564016c6b835f893151005b3548e0c022d1e9af
description: Service reps now receive conversational, step-by-step resolution guidance from Service Assistant with dynamic service plans. With dynamic service plans, Service Assistant automatically monitors a case, messaging session, and voice voice call as the record progresses and updates the steps of the plan in real time. For each step of the plan, Service Assistant performs a fresh review of the active record data, subagent instructions, knowledge articles, and agent actions to provide the most accurate resolution. In addition, dynamic service plans provide access to the Service Assistant chat where service reps can ask the agent for knowledge information on demand, look up customer information, and ask to execute agent actions.
products:
  - Cross Cloud
release: "264"
---
# Get Real-Time Issue Resolution with Dynamic Service Plans

Service reps now receive conversational, step-by-step resolution guidance from Service Assistant with dynamic service plans. With dynamic service plans, Service Assistant automatically monitors a case, messaging session, and voice voice call as the record progresses and updates the steps of the plan in real time. For each step of the plan, Service Assistant performs a fresh review of the active record data, subagent instructions, knowledge articles, and agent actions to provide the most accurate resolution. In addition, dynamic service plans provide access to the Service Assistant chat where service reps can ask the agent for knowledge information on demand, look up customer information, and ask to execute agent actions.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce for Service and Agentforce 1 add-ons. This feature requires the Service Planner and the Adaptive Experience add-ons.

**Feature Support:** This feature is supported in Service Assistant for Case, Messaging, and Voice.

**When:** Dynamic Service Plans for case and messaging are generally available starting July 21, 2026. Dynamic Service Plans for Voice are available starting September 4, 2026.

**Who:**

- To set up dynamic service plans for case and messaging, Salesforce admins need the Service Planner Builder permission set.
- To use dynamic service plans for case and messaging, service reps need the Service Planner User permission set.
- To create dynamic service plans for messaging sessions, the ServicePlanner User requires the Agent Messaging Access custom permission set that includes these permissions. No additional permissions are required for dynamic plans for case.
    - App permission: Access Conversations Entries
    - Messaging Sessions object permission: Read, View All Fields

**Why:** Previously, Service Assistant only provided issue resolution guidance for cases. Now, Service Assistant is an autonomous, real-time agent for messaging sessions that adapts in real time to fast-paced conversations, providing active resolution guidance grounded in your knowledge articles and surfacing relevant actions directly to service reps.

**How:** Complete the general setup steps for Service Assistant for Case, Messaging, or Voice and then turn on Dynamic Service Plans from the Case, Messaging, or Voice tab of the Service Assistant Setup page.

![Service Assistant for Messaging](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_msg.png)

#### See Also

- [_Salesforce Help_: Service Assistant Features Overview](https://help.salesforce.com/s/articleView?id=service.sp_features.htm&language=en_US)
- [_Salesforce Help_: Service Assistant Agent, Component, and Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&language=en_US)
- [_Salesforce Help_: Service Plans](https://help.salesforce.com/s/articleView?id=service.sp_plans.htm&language=en_US)
- [_Salesforce Help_: Service Assistant Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&language=en_US)
- [_Salesforce Help_: General Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&language=en_US)
- [_Salesforce Help_: Service Assistant for Case Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_case.htm&language=en_US)
- [_Salesforce Help_: Service Assistant for Messaging Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_messaging.htm&language=en_US)
- [_Salesforce Help_: Service Assistant for Voice Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_voice.htm&language=en_US)
- [_Salesforce Help_: Complete General Setup](https://help.salesforce.com/s/articleView?id=service.sp_setup_basics.htm&language=en_US)
- [_Salesforce Help_: Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&language=en_US)
- [_Salesforce Help_: Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&language=en_US)
- [_Salesforce Help_: Set Up Service Assistant for Voice](https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&language=en_US)