---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d416c71b0522627e085440ed3113097a2df8f2c65365420110710637a21613e2
title: Provide Service Reps Dynamic, Real-Time Issue Resolution Guidance for Voice Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_vc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_vc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93f509f3658897fe463b749a68967cda772b439a6390c06e09947ad11f62943b
description: Service Assistant brings real-time, conversational issue resolution guidance to voice calls. During voice calls, service reps receive dynamic, step-by-step service plans that adapt instantly to the live conversation. Service Assistant provides resolution guidance grounded in your knowledge base and can complete tasks directly with agent actions. Service reps can also get on-demand support from the Service Assistant chat box.
products:
  - Cross Cloud
release: "264"
---
# Provide Service Reps Dynamic, Real-Time Issue Resolution Guidance for Voice Calls

Service Assistant brings real-time, conversational issue resolution guidance to voice calls. During voice calls, service reps receive dynamic, step-by-step service plans that adapt instantly to the live conversation. Service Assistant provides resolution guidance grounded in your knowledge base and can complete tasks directly with agent actions. Service reps can also get on-demand support from the Service Assistant chat box.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. The Service Planner and Adaptive Experience add-ons are required.

**Feature support:** Service Assistant for Voice is supported with these telephony models and providers:

- Salesforce Voice (Native Voice)
- Salesforce Voice with Telephony Providers (third-party telephony), which includes:
    - Salesforce Voice with Amazon Connect
    - Salesforce Voice with Partner Telephony
    - Salesforce Voice with Partner Telephony from Amazon Connect

**When:** Service Assistant for Voice is available starting September 4, 2026.

**Who:**

- To set up Service Assistant for Voice, Salesforce admins need the Service Planner Builder permission set and the Voice Call Eligibility Flow Access custom permission set that grants access to the eligibility flow that determines which types of voice calls can have a service plan.
- To use Service Assistant for Voice, service reps need the Service Planner User permission set and the Voice Call Eligibility Flow Access custom permission set that grants access to the voice call eligibility flow.
- To generate service plans for voice calls, the Service Planner User requires the Agent Voice Access custom permission set with these app permissions:
    - Access Conversation Entries
    - View All Voice and Video Calls

**Why:** Previously, Service Assistant provided issue resolution guidance only for cases and messaging sessions. Now, Service Assistant brings real-time resolution support to voice calls. It persistently monitors the voice call transcript and proposes and updates resolution steps in real time.

**How:** To set up Service Assistant for Voice, go to the Voice tab of the Service Assistant Setup page and complete the voice configuration steps, which include creating eligibility criteria, granting users access, turning on Service Assistant for Voice, and adding the component to the voice call record page. If you have Service Assistant for Case or Messaging, you can reuse your existing Service Assistant agents, subagents, and actions for voice, or create dedicated agents for voice.

![Service Assistant for Messaging](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sp_vc.png)

#### See Also

- [_Salesforce Help:_ Set Up Service Assistant for Voice](https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&language=en_US)
- [_Salesforce Help_: Service Assistant Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&language=en_US)
- [_Salesforce Help_: Grounding with Voice Call Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data_vc.htm&language=en_US)
- [_Salesforce Help:_ General Permissions for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&language=en_US)
- [_Salesforce Help:_ Service Assistant for Voice Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_voice.htm&language=en_US)
- [_Salesforce Help:_ Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&language=en_US)