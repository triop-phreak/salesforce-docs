---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7d09f4928e8657e926020bc26aea3bb51fa8daf8772d3f1b6510ee8779d05e1
title: General Service Assistant Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_features_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_features_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59b60ed72515bd45e3e98efc60614ec17ff795f7b14e62b2e1b17ddcc160279c
description: Review the Service Assistant features that are available across all supported objects and plan types.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# General Service Assistant Features

Review the Service Assistant features that are available across all supported objects and plan types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- [Service Plans](https://help.salesforce.com/s/articleView?id=service.sp_features_general.htm&release=264.0.0&type=5)
- [Agent Chat](https://help.salesforce.com/s/articleView?id=service.sp_features_general.htm&release=264.0.0&type=5)
- [Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_features_general.htm&release=264.0.0&type=5)
- [Agent Actions](https://help.salesforce.com/s/articleView?id=service.sp_features_general.htm&release=264.0.0&type=5)
- [Multiple Service Assistant Agents](https://help.salesforce.com/s/articleView?id=service.sp_features_general.htm&release=264.0.0&type=5)
- [Translation](https://help.salesforce.com/s/articleView?id=service.sp_features_general.htm&release=264.0.0&type=5)

## Service Plans

A service plan is the core capability of Service Assistant. It provides a record summary and step-by-step resolution guidance grounded in your company data, such as subagents, knowledge articles, and related records.

There are two plan types: guidance plans and dynamic plans.

- Guidance plans provide a static checklist of steps that a service rep works through and that doesn't update in real time. They're supported only for cases and are good for cases with stable, predictable resolution workflows (left).
- Dynamic plans provide a real-time, conversational workflow where Service Assistant creates each step one at a time based on the latest record information and updates each step as the record changes. They're supported for both case, messaging, and voice and are a good fit for fast paced customer issues and issues where the resolution path shifts as new information arrives (right).

![Service plan example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_gp_dp.png)

Service Assistant for Case supports both plan types. You choose which one to turn on from the Service Assistant Setup page. You can't turn on both at the same time. Service Assistant for Messaging supports dynamic plans only.

Find more reference guidance in [Service Assistant Service Plans](https://help.salesforce.com/s/articleView?id=service.sp_plans.htm&type=5&language=en_US).

## Agent Chat

Agent Chat adds a two-way chat interface to Service Assistant so service reps can interact with the agent while working through a plan. Reps can ask questions, request clarification on a step, search the knowledge base, or ask Service Assistant to perform an action.

Agent Chat is automatically available for dynamic service plans. Agent Chat for guidance plans is available only when you turn on Chat with Service Assistant in the Guidance Plans section of the Case tab on the Service Assistant Setup page. In addition, when you turn on Agent Chat for guidance plans, Service Assistant doesn't operate as a proactive agent. It doesn't automatically present knowledge information or actions, or update the checklist when there's new information in the case.

Agent Chat is built in for both guidance plans and dynamic plans in the new Agentforce Builder. For agents in the legacy builder, add the General CRM and General FAQ subagents to your Service Assistant agents. See [Agent Chat for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&language=en_US).

![Example of the Service Assistant chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_chat.png)

Find more reference guidance in [Service Assistant Agent Chat](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&language=en_US&type=5).

## Knowledge Grounding

Service plans can include steps derived directly from your company's knowledge articles, which keeps guidance accurate and aligned with your current policies. Knowledge grounding is supported through Agentforce Data Libraries, which index your knowledge base into chunks. When a plan is drafted for guidance plans or started for dynamic plans, Service Assistant searches for and retrieves the most relevant information to fill any gaps left by your subagents and instructions with more specific details.

All steps in a service plan are cited with hyperlinks to the articles. Where the citations appear differs between plan types. Guidance plans have a single Sources section at the bottom of the component that lists every article used to create the plan (left image). Dynamic plans show a Sources section at the bottom of each step that links to the article used for that step (right image).

![Service plan example with citation callouts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_topic_ka_highlight\(3\).png)

Custom permissions are required for the ServicePlanner User to incorporate knowledge data into a plan and for service reps to view knowledge-based steps. See [Best Practices for Grounding Service Assistant in Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&language=en_US).

Service Assistant supports all Agentforce Data Library types. The best practices and permissions guidelines in this documentation cover the Knowledge data type, which is the standard type.

Find more reference guidance in [Grounding Service Assistant with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&language=en_US&type=5).

## Agent Actions

Agent actions automate tasks in plan steps and surface directly to the service rep in the component. Service Assistant supports all standard Agentforce actions and you can build custom actions. We don't provide prebuilt actions for Service Assistant. [Custom Lightning types](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_enhance.htm&type=5&language=en_US) are supported.

Setup of agent actions and custom Lightning types follows the standard Agentforce setup process. We provide only setup recommendations and guidelines.

Actions are supported in both dynamic plans and guidance plans, but they behave differently.

In dynamic plans, actions surface within plan steps for service reps to execute. Depending on how the action is configured, the action can also execute automatically.

In guidance plans for a case, actions are supported only through Agent Chat. They don't surface directly in the service plan. To use agent actions, service reps explicitly request that Service Assistant perform an action in the chat. To provide direct automation of the plan steps for guidance plans, you can use quick actions. See [Grounding with Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&type=5&language=en_US).

All actions are surfaced and executed in the context of the ServicePlanner User (the agent user). The user requires direct access and permissions to the function of the actions. All action permissions follow the standard Agentforce permissions. See [User Access for Standard Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&type=5&language=en_US).

Find more reference guidance in [Grounding Service Assistant with Agent Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions_matching.htm&language=en_US).

## Multiple Service Assistant Agents

Service Assistant supports the creation of up to 150 agents. Multiple agents let you specialize agents across business units, products, or service categories. You can assign each agent its own set of subagents, instructions, and data libraries.

Setup requires that you create an autolaunched flow that takes the recordId as input and outputs the API name of the agent to assign to the record. Configure your flow, its routing conditions, and outcomes to match your business requirements. We don't provide a flow template.

Find more reference guidance in [Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&language=en_US).

## Translation

Service Assistant shows service plans in the service rep's language, but how it translates depends on the plan type.

- Guidance plans use Real-Time Translations to translate plan steps into the service rep's preferred language. Guidance plans are supported only for case.
- Dynamic plans use the Agent Default Language and Agent Allowed Languages that you set in the agent's language settings. Service Assistant uses the language of the service rep who starts the plan when it's an allowed language. Otherwise, it uses the Agent Default Language. Dynamic plans are supported for case, messaging, and voice.

Find more reference guidance in [Service Assistant Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_ov.htm&release=264.0.0&type=5 "Learn how and when translation occurs in Service Assistant."). To translate dynamic plans, you must a language parameter to your agent's Agent Script. See [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.").

![The Service Assistant component showing a dynamic plan in Spanish for a service rep whose language is Spanish. The component name, steps, and chat box are also in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation.png)