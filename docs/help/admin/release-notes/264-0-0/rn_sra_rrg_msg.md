---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a0b41b44a5358f1d7af41ab7c58dfe0e4448c0f1fed25af9ee881c3811d974c
title: Ground Messaging Service Plans with Related Record Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_rrg_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_rrg_msg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89d972e00a8ed0bc122451b07b501633ea17e8e594dc7c866585c55191dfa592
description: "Give service reps more contextual, detailed plan steps for messaging sessions by grounding Service Assistant in related record data using the Messaging Session Related Record Details prompt template we provide you. By default, the prompt template retrieves Account and Case data related to the messaging session, which Service Assistant references when it creates plan steps. To add data from other objects and fields, modify the prompt template. Previously, Service Assistant for Messaging grounded only in standard grounding sources: the conversation transcript, knowledge articles, and context variables."
products:
  - Cross Cloud
release: "264"
---
# Ground Messaging Service Plans with Related Record Data

Give service reps more contextual, detailed plan steps for messaging sessions by grounding Service Assistant in related record data using the Messaging Session Related Record Details prompt template we provide you. By default, the prompt template retrieves Account and Case data related to the messaging session, which Service Assistant references when it creates plan steps. To add data from other objects and fields, modify the prompt template. Previously, Service Assistant for Messaging grounded only in standard grounding sources: the conversation transcript, knowledge articles, and context variables.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature support:** This feature is supported in Service Assistant for Messaging.

**When**: This feature is available starting October 7, 2026.

**Who:**

- To set up related record grounding for messaging, Salesforce admins need the Service Planner Builder and Prompt Template Manager permission sets.
- To view related record data in a service plan, service reps need the Service Planner User permission set, Prompt Template User permission set, and read access to all fields and objects included in your prompt template.
- To ground service plans in related records, the ServicePlanner User needs read access to all objects and fields included in your prompt template.

**How**: To enable related record grounding for messaging, complete the general Service Assistant for Messaging setup. After, go to the Messaging tab of the Service Assistant Setup page and turn on Include Context from Related Records. After, click **Go to Prompt Template**, and review the Messaging Session Related Record Details prompt template. By default, the prompt template is already active and contains standard Case and Account fields. You can use the default prompt template as is or customize it to add additional objects and fields.

![Include Context from Related Records toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sp_rrg_msg.png)

Default configuration for the Messaging Session Related Record Details prompt template.

![Messaging Session Related Record Details prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sp_rrg_msg_pt_default.png)

#### See Also

- [_Salesforce Help:_ Related Record Grounding for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_rrg_msg.htm&language=en_US)
- [_Salesforce Help:_ Set Up Related Record Grounding for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_msg.htm&language=en_US)