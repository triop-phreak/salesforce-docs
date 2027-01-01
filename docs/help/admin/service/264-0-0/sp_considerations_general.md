---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ee41c8bba00527d208ad3004f648f44cbd5caad4854d8c96e47fe9efb548ee
title: General Considerations for Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_considerations_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_considerations_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91594831d22a6b3520308cbc2ae73a94560cb22fa87ea9dba04e36fa9afc5453
description: Review functionality, grounding, agent, and language considerations for Service Assistant.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# General Considerations for Service Assistant

Review functionality, grounding, agent, and language considerations for Service Assistant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Beginning in April 2026, agent topics are called subagents. There are no changes to functionality. During this transition, you might see a mix of the new and previous terms in the documentation.

## General Considerations

Keep these functionality considerations in mind as you set up Service Assistant. These considerations are also provided in each respective area of this documentation.

**General Functionality**

- Service Assistant currently supports the [legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_explore.htm&type=5&language=en_US). Starting December 2, 2026, you build and manage Service Assistant agents in the new Agentforce Builder, and you can migrate your existing agents from the legacy builder. Existing agents stay available in the legacy builder until we announce the end of support. See [Service Assistant Agent Migration FAQ](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5 "Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.").
- Specific permissions are required to access and use Service Assistant. See [Permissions and Licensing for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_permissions.htm&type=5&language=en_US).
- Assign a User Role to each of your users. See [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US) and [Assign Users to Role](https://help.salesforce.com/s/articleView?id=platform.assigning_users_to_roles.htm&type=5&language=en_US).
- A service plan is generated only when the record meets your eligibility criteria. See [Service Plan Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&release=264.0.0&type=5 "Eligibility criteria determine which cases, messaging sessions, and voice calls get a service plan. Set the criteria in an autolaunched flow, and learn what service reps see when a record is or isn't eligible.").
- Service Assistant isn't supported on mobile apps (the Salesforce app, custom apps, and Service Console on mobile devices). This limitation applies to native mobile apps, not web browsers accessed through mobile devices. Although Service Assistant appears in mobile web browsers, full functionality isn't guaranteed.
- Service Assistant supports up to 2,000 concurrent users at a time.
- Guidance plans include URLs from your subagent instructions or knowledge articles in plan steps. Dynamic plans remove URLs from plan steps.

**Grounding and Data Masking**

- Service Assistant is grounded in these data sources. See [Grounding Sources](https://help.salesforce.com/s/articleView?id=service.sp_blocks_intro.htm&type=5&language=en_US).
    - Record data (required): case data through Service AI Grounding, and the conversation transcript for messaging and voice
    - Your service policies and practices transcribed in subagents and instructions (required)
    - Knowledge data through Agentforce Data Libraries (optional). See [Set Up Knowledge Grounding (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&release=264.0.0&type=5 "Ground service plans in your knowledge base with Agentforce Data Libraries.").
    - Related record data through related record grounding (optional). See [Grounding with Related Record Data (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg.htm&release=264.0.0&type=5 "Ground Service Assistant in data from related records to provide more contextual and detailed service plans.").
    - Standard and custom case object quick actions (optional). See [Grounding Service Assistant with Agent Actions (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&release=264.0.0&type=5 "Learn how Service Assistant uses agent actions to automate plan steps and review our recommended configuration guidelines.").
- Each optional feature requires additional permissions. See [Permissions and Licensing for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_permissions.htm&type=5&language=en_US).
- Each record type has default grounding data. Service Assistant uses case data through Service AI Grounding, and grounds messaging and voice service plans in the conversation transcript by default. To add more data, use related record grounding. See [Service Assistant Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&release=264.0.0&type=5 "Learn how Service Assistant processes record data to create service plans."), [Grounding with Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data.htm&release=264.0.0&type=5 "Service Assistant grounds in record data to identify customer issues, assign subagents, and build service plans for cases, messaging sessions, and voice calls."), and [Grounding with Related Record Data (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg.htm&release=264.0.0&type=5 "Ground Service Assistant in data from related records to provide more contextual and detailed service plans.").
- Only String and Text Area fields are supported for grounding. Encrypted fields aren't supported.
- Guidance plans are grounded in the context of the ServicePlanner User's permissions, so service reps can see grounded responses for fields and objects they don't have direct access to. For dynamic plans, both the service rep and the ServicePlanner User need direct access to all grounding data. See [Service Assistant Grounding Data Access](https://help.salesforce.com/s/articleView?id=service.sp_ground_data.htm&release=264.0.0&type=5 "Service plans are generated using the permissions of the ServicePlanner User (the agent user), which has a broader scope of grounding source data access to provide the most comprehensive service plans. This access supersedes any individual field-level security or sharing rules for service reps. The information in this section describes how the ServicePlanner User's permissions govern data access for each grounding source. We recommend configuring the ServicePlanner User's permissions to align with the data access and sharing rules required for your service reps.").
- In guidance plans, Service Assistant can propose its own steps that aren't based on your grounding sources. These steps are marked with an asterisk (\*). Proposed steps appear when there isn't enough information in your subagents, instructions, or knowledge articles. In dynamic plans, Service Assistant doesn't use an asterisk. Instead, it tells the service rep that there's no information in your company documents and then offers a suggestion.

**Agent Details**

- As part of the Agentforce suite, Service Assistant has its own template and type in the Agentforce Builder: **Agentforce Service Assistant**. It's not officially categorized as an employee agent.
- As part of the agent creation process, an agent user named ServicePlanner User is auto-created. It's set to the listed configuration, and the agent record is active by default.
    - Email: noreply@salesforce.com
    - Username: ServicePlanner User
    - Type: ServicePlanner
    - Profile: Einstein Agent
    - User license: Einstein Agent
    - Permission set: Service Planner Agent User and Agentforce\_Service\_Assistant Permissions
- Assign a User Role to the ServicePlanner User (the agent user). See [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US) and [Assign Users to Role](https://help.salesforce.com/s/articleView?id=platform.assigning_users_to_roles.htm&type=5&language=en_US).
- Service Assistant supports translation for guidance plans for Case only. See [Service Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&type=5&language=en_US).

**Agent Testing**

- Service Assistant creates service plans on record pages, so you can't test service plans in [Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&type=5&language=en_US).
- Use Preview in Agentforce Builder to check how your subagents, instructions, and actions respond. Preview doesn't create a service plan on a record, so it doesn't show how a plan appears to service reps.
- To test how your subagents and actions work in a service plan, create service plans on case, messaging, or voice records. See [Test Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_comps_build.htm&language=en_US).

## Other Considerations

Review the languages, LLM models, and other functionality that Service Assistant supports.

**Feature Language and Locale Support**

- Service Assistant supports translation for guidance plans for case only. Dynamic plans for case, messaging, and voice aren't translated. The agent user's (ServicePlanner User) locale must be set to English.
- The Service Assistant Setup page is translated into all supported languages and locales.

**Feature Large Language Model Support**

Service Assistant supports only OpenAI GPT-4. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US).

**Feature Region Support**

Service Assistant supports only the GPT-4 Omni geo-aware model. See [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5&language=en_US).

**Einstein Trust Layer Service Support**

Service Assistant supports these Trust Layer services, as described in [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US). You can configure all Trust Layer services to your preferences.

- Dynamic grounding with Service Data Retrieval: Relevant information from a Salesforce record is merged with the prompt to provide context.
- Prompt Defense: System policies help limit hallucinations and decrease the likelihood of unintended or harmful outputs by the agent reasoning engine (LLM).
- Data Masking: Sensitive information in prompts is masked before sending them to the large language model (LLM). You choose which fields to mask. See [Select What Data To Mask](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5&language=en_US).
- Toxicity Scores: Potentially harmful LLM responses are detected and flagged.
- Audit and Feedback: Service plan ratings gathered with the Feedback component are logged and stored in Data 360. Feedback can be used to improve service plans.