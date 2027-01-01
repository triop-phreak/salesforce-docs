---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9e88a279c405187e197f5dbfcd0c9f2e5d6341ba4d1ffb0b78a2026a65ec211
title: Service Assistant for Case Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_features_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_features_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d78b861920710c7b9ac547971dd14e8e2fc00b569d7d589278d5ea9f4192c31
description: Review the optional features for Service Assistant for Case that add to the general Service Assistant features.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Assistant for Case Features

Review the optional features for Service Assistant for Case that add to the general Service Assistant features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Because Service Assistant for Case supports two plan types, each feature overview indicates which plan type is supported.

- [Service Plan Customizations](https://help.salesforce.com/s/articleView?id=service.sp_features_case.htm&release=264.0.0&type=5)
- [Related Record Grounding](https://help.salesforce.com/s/articleView?id=service.sp_features_case.htm&release=264.0.0&type=5)
- [Case Catch-Up & Insights](https://help.salesforce.com/s/articleView?id=service.sp_features_case.htm&release=264.0.0&type=5)
- [Prompt Templates](https://help.salesforce.com/s/articleView?id=service.sp_features_case.htm&release=264.0.0&type=5)
- [Similar Cases](https://help.salesforce.com/s/articleView?id=service.sp_features_case.htm&release=264.0.0&type=5)
- [Translation](https://help.salesforce.com/s/articleView?id=service.sp_features_case.htm&release=264.0.0&type=5)

## Service Plan Customizations

| Feature support |
| --- |
| ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png) Service plan customizations are supported only with dynamic plans. |

Control when dynamic plans for case start and how they update when there's new information on the case. Dynamic plans for case offer two customizations on the Service Assistant Setup page.

- **Update Plans with Case Signals:** Service Assistant regenerates the current plan step in real time when a grounded case field is updated or a case comment is added or edited.
- **Skip the Plan Summary & Start Plans Automatically:** Service Assistant skips the plan summary and shows the first step of the plan right away, so service reps don't click **Start Plan**.

These features are optional. You can turn them on during the general Service Assistant for Case setup or after. Find more details about both features in these articles.

- [Grounding with Case Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data_case.htm&type=5&language=en_US)
- [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.")
- [Turn On Automatic Plan Start for Case (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_dp_start_case.htm&release=264.0.0&type=5 "Skip the plan summary and show the first step of a dynamic plan right away, so service reps can start resolving the customer's issue faster.")
- [Turn on Case Dynamic Plan Context Updates (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_dp_context.htm&release=264.0.0&type=5 "Turn on automatic tracking of case field and comment updates so Service Assistant regenerates the current step of a dynamic service plan with the latest case data.")

## Related Record Grounding

| Feature support |
| --- |
| ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png) Related record grounding feature is supported with both guidance and dynamic plans. |

When a case is created from a Messaging Session or a Voice Call, Service Assistant analyzes the transcripts of the records attached to a case to use as a grounding source. As a result, the case summary, summary steps, and drafted service plan include key details from the conversation.

Specifically, the case summary and summary steps state what occurred in the conversation and what resolution steps were completed. In addition, the drafted service plan starts the plan steps from where the conversation left off. Grounding with messaging and voice records is optional.

Only Messaging Session and Voice Call records are supported for grounding. The Messaging Session record must be set to ended and the voice call record must be set to Complete.

The example shows related record grounding for a guidance service plan, but how the feature operates and incorporates the data applies to dynamic plans too. There's no difference in the grounding behavior between plan types.

- Reference guide: [Grounding with Related Records](https://help.salesforce.com/s/articleView?id=service.sp_mvg.htm&type=5&language=en_US)
- Setup steps: [Set Up Record Grounding](https://help.salesforce.com/s/articleView?id=service.sp_mvg_setup.htm&type=5&language=en_US)

![Record grounding processing analysis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_msg_record_example.png)

## Case Catch-Up & Insights

| Feature support |
| --- |
| ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png) Case Catch-Up & Insights is supported with both guidance and dynamic plans. |

A capability of Service Assistant that generates a summary of case activity displayed as a card within the Service Assistant panel alongside the service plan. The card includes four sections in this order: Engagement Summary, Opening Sentiment, Account Summary, and Analytics.

Case Catch-Up & Insights works as a standalone capability within Service Assistant. Unlike other Service Assistant features, it doesn't require the general Service Assistant setup or agent creation. The only requirements are:

- Service Assistant is turned on from the Service Assistant Setup page.
- The Service Assistant Lightning web component is added to the case record page.

You turn on Case Catch-Up & Insights from the Case tab of the Service Assistant Setup page. After you turn it on, the page lists all available insights and you can choose which ones to activate. Certain insights require additional features, like Real-Time Insights, that you must setup.

- Feature reference: [Case Catch-Up & Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&type=5&language=en_US)
- Prompt template reference: [Case Catch-Up & Insights Prompt Templates](https://help.salesforce.com/s/articleView?id=service.sp_ccui_pt.htm&type=5&language=en_US)
- Setup guide: [Set Up Case Catch-Up & Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui_setup.htm&language=en_US&type=5)

![Case Catch-Up & Insights shown in the Service Assistant component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_case_insights.png)

## Prompt Templates

| Feature support |
| --- |
| ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png) Prompt templates are supported with both guidance and dynamic plans. |

Two prompt templates are available that incorporate service plan data into case emails, feed posts, and case summaries: Draft Service Plan Email and Summarize Case for Service Assistant.

Each template requires activation and configuration to be used with Service Assistant. Use of the Draft Service Plan Email template is available in the email composer on the Case Feed tab. Use of the Summarize Case prompt template is available through Enhanced Case Summaries.

You can also create custom agent actions that invoke the prompt template so that service reps can quickly draft summaries and emails directly in Agent Chat.

Reference guide and setup: [Add Plan Data to Case Communications](https://help.salesforce.com/s/articleView?id=service.sp_pt_setup.htm&type=5&language=en_US)

![Service plan Case update email work flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_email_workflow.png)

## Quick Actions

| Feature support |
| --- |
| ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png) Quick actions is supported only with guidance plans. |

Quick actions are an optional feature for guidance plans that surface automated workflows directly in plan steps. These actions appear as buttons within specific plan steps, so service reps complete tasks such as changing a case status or summarizing a record without leaving the Service Assistant component.

Quick actions are the only mechanism for surfacing automation directly in guidance plan steps. You can't surface agent actions in the plan steps. However, agent actions are accessible through Agent Chat. Using the chat, service reps explicitly request that Service Assistant perform an action. See [Agent Chat](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&language=en_US).

- Reference guide: [Grounding with Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&language=en_US&type=5)
- Setup steps: [Set Up Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa_setup.htm&language=en_US&type=5)

![Summarize case quick action launching the case summary work flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_qa_review_doc.png)

## Similar Cases

| Feature support |
| --- |
| ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png) Similar cases is supported only with guidance plans. |

A list of similar cases is displayed at the bottom of the component to provide service reps with historical context while working an active case.

Configuring this feature requires several setup steps in Data 360. You must create a search index and data retriever to ingest and index your historical case data. We walk you through a general configuration that uses the subject and description fields so that Service Assistant retrieves cases that are relevant to the active case the service rep is working. You can adjust our example configuration to include custom case fields and limit the search to a particular date range. You can also use an existing retriever if it has case data.

Reference guide and setup: [Set Up Similar Cases](https://help.salesforce.com/s/articleView?id=service.sp_sc_ov.htm&language=en_US&type=5)

![Similar cases appear at the bottom of the service plan.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_sc_citations.png)

## Translation

| Feature support |
| --- |
| ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png) Translation is supported with both guidance and dynamic plans. |

Service Assistant shows service plans in the service rep's language, but guidance plans and dynamic plans use different translation settings and rules.

Dynamic plans use the Agent Default Language and Agent Allowed Languages that you set in the agent's language settings. Service Assistant uses the language of the service rep who starts the plan when it's an allowed language. Otherwise, it uses the Agent Default Language. The plan summary always shows in English.

- Reference guide: [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans.")
- Setup steps: [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.")

![The Service Assistant component showing a dynamic plan in Spanish for a service rep whose language is Spanish. The component name, steps, and chat box are also in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation.png)

Guidance plans use Real-Time Translations to translate all text in the component from your company's preferred language into the service rep's preferred language. All text is automatically translated when service reps:

- Open a new case and a case summary is drafted.
- Draft or redraft a service plan.
- Open a case that has a plan with either a case summary or a drafted service plan.

Service Assistant supports the same languages as Real-Time Translations. See [Real-Time Translations](https://help.salesforce.com/s/articleView?id=service.messaging_translate_2.htm&type=5&language=en_US).

- Reference guide: [Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates guidance service plans.")
- Setup steps: [Set Up Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_setup.htm&release=264.0.0&type=5 "Turn on Real-Time Translations to translate guidance service plans into service reps' preferred language.")

![Scenario 2 example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_translation_2.png)