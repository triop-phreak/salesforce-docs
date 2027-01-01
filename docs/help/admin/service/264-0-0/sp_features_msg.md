---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6750551d7475aeba4dd16aa31afa617045592e576174a654d20cdf74b105bb9
title: Service Assistant for Messaging Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_features_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_features_msg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffe67ae3051d2c1b2c04d17c43c650cfc99252de1bf97777930dc59c2f623493
description: Review the optional features for Service Assistant for Messaging that add to the general Service Assistant features.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Assistant for Messaging Features

Review the optional features for Service Assistant for Messaging that add to the general Service Assistant features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Dynamic Plan Customizations

Choose how soon dynamic plans for messaging start. This feature is supported only with dynamic plans. The Choose Your Plan Speed section of the Service Assistant Setup page offers three plan speeds.

Standard (default)

When Service Assistant detects the customer's issue, service reps see a plan summary and then click **Start Plan** to generate the first step. Service reps wait for the plan summary to generate, and then wait again for the first step to generate after they click **Start Plan**.

Faster

When Service Assistant detects the customer's issue, service reps see a plan summary, and then the first step generates automatically. Service reps don't see the **Start Plan** button. Service reps wait for the plan summary to generate, but the first step shows immediately after the summary generates.

Fastest

When Service Assistant detects the customer's issue, service reps see the first step of the service plan. They don't see a plan summary or the **Start Plan** button.

A plan starts only after the record meets your [eligibility criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&language=en_US&type=5) and the chat session contains enough context for Service Assistant to identify the issue.

You can choose a plan speed during the general Service Assistant for Messaging setup or after. Find more details in these articles.

- Reference and setup: [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.")
- Messaging setup: [Setup Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&language=en_US&type=5)

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_msg_auto_start_skip_summary.png)

## Service Replies

A capability of Service Assistant that surfaces AI-generated suggested reply cards in the Service Assistant component during active messaging sessions.

Service reps can post or edit a reply before sending it to the customer. Service Replies and service plans operate independently. Suggested replies aren't used as grounding for service plans, and service plan steps aren't used to generate suggested replies. When a rep posts a reply, it enters the conversation and becomes available as context for future plan steps.

See [Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr.htm&language=en_US).

![Service Replies shown in the component alongside service plan steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_sr_workflow.png)

## Conversation Catch-Up

Conversation Catch-Up is a capability of Service Assistant that surfaces an AI-generated summary card in the Service Assistant component. The card captures the key points of an active conversation, so reps get up to speed without reading the entire transcript. When a voice call is transferred, the rep who takes over sees a summary card of the previous interaction and picks up right where the previous rep left off.

See [Set Up Conversation Catch-Up for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_ccu_setup.htm&type=5&language=en_US).

![Conversation Catch-Up for a messaging session](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_ccu_msg_ex.png)

## Related Record Grounding

Give service reps more contextual, detailed plan steps by grounding Service Assistant in related-record data. A default prompt template retrieves Account and Case data related to the messaging session, and Service Assistant references the data, along with your other grounding sources, each time it creates a plan step. To ground on data from other objects and fields, modify the prompt template.

To use this feature, turn on Include Context from Related Records on the Messaging tab of the Service Assistant Setup page, and then configure the prompt template. Both the ServicePlanner User and your service reps need access to the objects and fields that the prompt template references.

- Reference: [Grounding Messaging Service Plans with Related Records (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg_msg.htm&type=5&language=en_US)
- Setup: [Set Up Related Record Grounding for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_msg.htm&type=5&language=en_US).

## Translation

Show dynamic plans in the service rep's language. This feature is supported only with dynamic plans. Service Assistant uses the language of the service rep who starts the plan when it's an allowed language in the agent's language settings. Otherwise, it uses the Agent Default Language. The language changes only when a service rep sends a message in the agent chat. Service Assistant doesn't translate the plan for a rep who joins the session. The plan summary always shows in English.

To translate dynamic plans, add a language parameter to your agent's Agent Script.

- Reference: [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans.")
- Setup: [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.")