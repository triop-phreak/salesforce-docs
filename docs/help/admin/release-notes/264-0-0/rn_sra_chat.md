---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46cfaca7aeb938c6013f9c2c77091f86eefb432dc520b96a7a1ca053db6b49b7
title: Use the Service Assistant Chat to Receive Additional Resolution Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a36aed019529007d57b151dd0c8ef3fe9ae196ae1241b33ccad5ff075424ab3
description: Service reps can now interact directly with Agentforce Service Assistant with an agent chat box. When working a service plan, service reps can receive extra resolution support by using the agent chat box to ask Service Assistant questions, look up knowledge information, and draft emails and service plan summaries without leaving the Service Assistant component.
products:
  - Cross Cloud
release: "264"
---
# Use the Service Assistant Chat to Receive Additional Resolution Assistance

Service reps can now interact directly with Agentforce Service Assistant with an agent chat box. When working a service plan, service reps can receive extra resolution support by using the agent chat box to ask Service Assistant questions, look up knowledge information, and draft emails and service plan summaries without leaving the Service Assistant component.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature Support:** This feature is supported in Service Assistant for Case, Messaging, and Voice.

**When:** This feature is available starting July 21, 2026.

**Who:**

- To set up agent chat for Service Assistant Chat, Salesforce admins need the Service Planner Builder permission set.
- To use Agent Chat, service reps need the Service Planner User permission set.
- The ServicePlanner User (agent user) doesn’t require any specific permissions to access this feature.

**Why:** Previously, service reps relied only on the structured steps within a service plan to work. Now, they can use the Agent Chat interface to interact directly with Service Assistant for both guidance and dynamic plans to ask questions, look up account details and knowledge articles, and execute actions on demand, all without leaving the component. The chat experience for Service Assistant has context of the entire plan, conversation history, and record details to deliver grounded and accurate support. For Service Assistant, the chat experience is powered by the General CRM and General FAQ subagents, which grant Service Assistant access to gather and query information beyond the record details. Each subagent comes with standard actions, like Get Record Details and Draft and Revise Email. You must add these subagents to your agent.

**How:** Add the General FAQ and General CRM subagents to your Service Assistant agent. For dynamic service plans available for both Service Assistant for Case and Messaging, the chat interface is available by default when you turn on dynamic plans for each object in the Service Assistant Setup page. For guidance service plans available for Service Assistant for Case, you must turn on Chat with Service Assistant in the Guidance Plans section of Case tab in the Service Assistant Setup page. For Case, only one plan type can be enabled at a time: dynamic or guidance.

![Service Assistant chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_chat.png)

#### See Also

- [_Salesforce Help_: Service Assistant Agent Chat](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&language=en_US)