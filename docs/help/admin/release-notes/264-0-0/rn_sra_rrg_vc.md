---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 403db3eab9c5e70b32d2e7b573325037ae7a0494b4a73e78240a5e3f1ec1486b
title: Ground Voice Service Plans with Related Record Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_rrg_vc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_rrg_vc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90b6ebd01986ee5767298fb150904f5cadb26581204d462cbe58f912413c9fae
description: "Give service reps more contextual, detailed service plans for voice calls by grounding Service Assistant in related record data using the Voice Call Related Record Details prompt template and Get Related Record Details for a Voice Call template-triggered prompt flow we provide you. The prompt template retrieves standard and custom Voice Call fields that you specify, and the flow retrieves pre-set Account and Case field data. Service Assistant references both when it creates service plan steps. Previously, Service Assistant for Voice grounded only in standard grounding sources: the conversation transcript, knowledge articles, actions, and context variables."
products:
  - Cross Cloud
release: "264"
---
# Ground Voice Service Plans with Related Record Data

Give service reps more contextual, detailed service plans for voice calls by grounding Service Assistant in related record data using the Voice Call Related Record Details prompt template and Get Related Record Details for a Voice Call template-triggered prompt flow we provide you. The prompt template retrieves standard and custom Voice Call fields that you specify, and the flow retrieves pre-set Account and Case field data. Service Assistant references both when it creates service plan steps. Previously, Service Assistant for Voice grounded only in standard grounding sources: the conversation transcript, knowledge articles, actions, and context variables.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature support:** This feature is supported in Service Assistant for Voice.

**When**: This feature is available starting October 7, 2026.

**Who:**

- To set up related record grounding for voice, Salesforce admins need the Service Planner Builder and Prompt Template Manager permission sets.
- To view related record data in a service plan, service reps need the Service Planner User permission set, Prompt Template User permission set, and read access to all fields and objects included in your prompt template and flow.
- To ground service plans in related records, the ServicePlanner User needs read access to all objects and fields included in your prompt template and flow.

**How**: To turn on related-record grounding, go to the Voice tab of the Service Assistant Setup page and turn on Include Context from Related Records. Select **Go to Prompt Template**, and then configure and activate the Voice Call Related Record Details prompt template. Then go to the Flows Setup page and configure and activate the Get Related Record Details for a Voice Call template-triggered prompt flow.

![Include Context from Related Records toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sp_rrg_vc.png)

Default configuration for the Get Related Record Details for a Voice Call template triggered prompt flow.

![Get Related Record Details for a Voice Call flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sp_rrg_vc_flow_default.png)

#### See Also

- [_Salesforce Help:_ Related Record Grounding for Voice](https://help.salesforce.com/s/articleView?id=service.sp_rrg_vc.htm&language=en_US)
- [_Salesforce Help:_ Set Up Related Record Grounding for Voice](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_vc.htm&language=en_US)