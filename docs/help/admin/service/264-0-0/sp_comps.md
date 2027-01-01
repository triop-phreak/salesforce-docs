---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c2c123d791a6d7aeac39b6b9fa21f2f45c7fb15096eee0759860b8574323495
title: Ground Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_comps.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_comps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49b25e547384ef6312466bc41f45652294a77dc7f26a2891b63d3abc2d9036b3
description: Review reference guidance and best practices for grounding Service Assistant in your company data through various grounding sources.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Ground Service Assistant

Review reference guidance and best practices for grounding Service Assistant in your company data through various grounding sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This section provides reference guidance for the features used to ground Service Assistant in your company's data. We provide recommendations, best practices, and examples so that your data is optimized for Service Assistant.

Service Assistant is grounded in these core data sources.

- Case data through Service AI Grounding
- Messaging session data from the chat feed
- Voice call data from the transcript
- Your service policies and practices transcribed in subagents and instructions
- Knowledge data through Agentforce Data Libraries
- Agent actions
- Context variables

Grounding Service Assistant with subagents, knowledge, and actions requires some planning and preparation to make sure each source is optimized for Service Assistant. We provide guidelines and best practices for setting up each grounding source so that it's optimized for your service plans.

Service Assistant also supports related records recording for case, messaging, and voice.

- **[Service Assistant Grounding Sources](https://help.salesforce.com/s/articleView?id=service.sp_blocks_intro.htm&release=264.0.0&type=5)**  
    To create a service plan that's specific to your company's policies and practices, Service Assistant grounds itself in your data through several grounding sources: record data, subagents, agent actions, knowledge, and related records.
- **[Service Assistant Grounding Data Access](https://help.salesforce.com/s/articleView?id=service.sp_ground_data.htm&release=264.0.0&type=5)**  
    Service plans are generated using the permissions of the ServicePlanner User (the agent user), which has a broader scope of grounding source data access to provide the most comprehensive service plans. This access supersedes any individual field-level security or sharing rules for service reps. The information in this section describes how the ServicePlanner User's permissions govern data access for each grounding source. We recommend configuring the ServicePlanner User's permissions to align with the data access and sharing rules required for your service reps.
- **[Grounding with Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data.htm&release=264.0.0&type=5)**  
    Service Assistant grounds in record data to identify customer issues, assign subagents, and build service plans for cases, messaging sessions, and voice calls.
- **[Grounding Service Assistant with Subagents](https://help.salesforce.com/s/articleView?id=service.sp_topics_start.htm&release=264.0.0&type=5)**  
    Learn the role of subagents in Service Assistant and review guidelines for creating them.
- **[Grounding Service Assistant with Knowledge (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5)**  
    Use Agentforce Data Libraries to ground Service Assistant in your knowledge.
- **[Grounding Service Assistant with Agent Actions (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&release=264.0.0&type=5)**  
    Learn how Service Assistant uses agent actions to automate plan steps and review our recommended configuration guidelines.
- **[Grounding with Context Variables (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_cv.htm&release=264.0.0&type=5)**  
    Learn how Service Assistant uses context variables to pass the active record ID into plan steps and actions, and review the configuration guidelines.
- **[Grounding with Related Record Data (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg.htm&release=264.0.0&type=5)**  
    Ground Service Assistant in data from related records to provide more contextual and detailed service plans.
- **[Grounding Service Assistant with Quick Actions (Optional) (Case Only) (Guidance Plans Only)](https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&release=264.0.0&type=5)**  
    Learn our recommended best practices for implementing quick actions in guidance plans so you can create automated and actionable service plans.

#### See Also

- [_Salesforce Help_: What Are Data Libraries?](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&language=en_US)
- [_Salesforce Help_: Prepare Your Data for Agentforce Data Libraries](https://help.salesforce.com/s/articleView?id=ai.data_library_prepare.htm&language=en_US)
- [_Salesforce Help_: Agent Topics](https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&language=en_US)