---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27faf010fade8fe755bb54fb72f809e9880d4b7c4ea8439a44d3d3faf812bd20
title: Provide Service Reps Dynamic, Real-Time Issue Resolution Guidance for Messaging Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sra_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1351cbfbc037ccf2ad63b41fcbb2430f467caed85a099efdceb765167faf10d4
description: Service Assistant brings real-time, conversational issue resolution guidance to messaging sessions. Service reps receive dynamic, step-by-step service plans that adapt instantly to live conversations and automate plan steps with agent actions. In addition, service reps can receive additional, on-demand support using the agent chat box.
products:
  - Cross Cloud
release: "262"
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

![Service Assistant for Messaging](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_sra_msg.png)

#### See Also

- [_Salesforce Help_: Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_msg_setup.htm&language=en_US)
- [_Salesforce Help_: Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&language=en_US)
- [_Salesforce Help_: Set Up Multiple Agent Record Assignment](https://help.salesforce.com/s/articleView?id=service.sp_ma_setup.htm&language=en_US)