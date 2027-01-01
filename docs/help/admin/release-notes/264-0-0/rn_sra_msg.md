---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb55acd8b761984d16ea0d46ef92b7a912bd09f534ab36d6ca89606d8233d6b1
title: Provide Service Reps Dynamic, Real-Time Issue Resolution Guidance for Messaging Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 624e003bc2f58eda3c7285b09e66c63196b6d5b53a14d5bc682acb45e7f1c8a3
description: Service Assistant brings real-time, conversational issue resolution guidance to messaging sessions. Service reps receive dynamic, step-by-step service plans that adapt instantly to live conversations and automate plan steps with agent actions. In addition, service reps can receive additional, on-demand support using the agent chat box.
products:
  - Cross Cloud
release: "264"
---
# Provide Service Reps Dynamic, Real-Time Issue Resolution Guidance for Messaging Sessions

Service Assistant brings real-time, conversational issue resolution guidance to messaging sessions. Service reps receive dynamic, step-by-step service plans that adapt instantly to live conversations and automate plan steps with agent actions. In addition, service reps can receive additional, on-demand support using the agent chat box.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature Support:** Service Assistant for Messaging supports Enhanced Chat, Facebook, and WhatsApp channels.

**When:** This feature is available starting July 21, 2026.

**Who:**

- To set up Service Assistant for Messaging, Salesforce admins need the Service Planner Builder permission set and Messaging Eligibility Flow Access custom permission set that grants access to the messaging session eligibility flow.
- To use Service Assistant for Messaging, service reps need the Service Planner User permission set and the Messaging Eligibility Flow Access custom permission set that grants access to the messaging session eligibility flow.
- To generate service plans for messaging sessions, the ServicePlanner User requires the Agent Messaging Access custom permission set that includes these permissions.
    - App permission: Access Conversations Entries
    - Messaging Sessions object permission: Read, View All Fields

**Why:** Previously, Service Assistant only provided issue resolution guidance for cases. Now, Service Assistant is an autonomous, real-time agent for messaging sessions that adapts in real time to fluid conversations.

**How:** To set up Service Assistant for Messaging, go to the Service Assistant Setup page and complete the messaging configuration steps, which include creating eligibility criteria, turning on Service Assistant for messaging, and adding the component to the messaging session record page. You can reuse your existing Service Assistant agents, subagents, and actions for messaging, or create dedicated agents specifically for messaging channels.

![Service Assistant for Messaging](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_msg.png)

#### See Also

- [_Salesforce Help_: Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&language=en_US)
- [_Salesforce Help_: Service Assistant Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&language=en_US)
- [_Salesforce Help_: Grounding with Messaging Session Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data_msg.htm&language=en_US)
- [_Salesforce Help_: General Permissions for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&language=en_US)
- [_Salesforce Help_: Service Assistant for Messaging Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_messaging.htm&language=en_US)