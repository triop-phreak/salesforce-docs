---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e2d4f43bfcb43c40e2da2e20c5522a8b86ed6a6aa13f8a190b19bc779dc7b2e
title: Configure Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_extend_ov.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_extend_ov.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb94354f0771ab456c22e2eae887e264d759a0f2009b08751aba6a06a9c6f56e
description: After you set up and turn on Service Assistant, extend your agent with optional features that ground service plans in more of your data, customize how Service Assistant works, and give service reps additional resolution tools.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Configure Service Assistant

After you set up and turn on Service Assistant, extend your agent with optional features that ground service plans in more of your data, customize how Service Assistant works, and give service reps additional resolution tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Service Assistant creates service plans as soon as you set it up and turn it on. The features in this section are optional. Each one extends what Service Assistant can do by grounding service plans in more of your data, giving you more ways to configure how plans work, or giving service reps more tools to resolve the customer's issue. Turn on only the features that fit your service processes.

## Grounding Extensions

Ground service plans in related records, such as Account or Contact, for more contextual and detailed plans. Related record grounding is supported for Service Assistant for Case, Messaging, and Voice.

- [Grounding with Related Records](https://help.salesforce.com/s/articleView?id=service.sp_rrg.htm&type=5&language=en_US)
- [Set Up Related Record Grounding](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup.htm&release=264.0.0&type=5 "Ground service plans in related records, such as Account or Contact, to provide more contextual and detailed service plans.")

## Feature Extensions

These features give you more ways to configure how Service Assistant works for your company.

**Dynamic Plan Customizations**

Control when dynamic plans start and how they update. For case, update the current plan step when case fields or comments change, and skip the plan summary so plans start automatically. For messaging, choose how soon plans start with the Standard, Faster, or Fastest plan speed. Voice plans have no customizations.

- [Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&release=264.0.0&type=5 "Customize when dynamic plans start and how they update when there's new information for the record.")
- [Turn On Automatic Plan Start for Case (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_dp_start_case.htm&release=264.0.0&type=5 "Skip the plan summary and show the first step of a dynamic plan right away, so service reps can start resolving the customer's issue faster.")
- [Turn on Automatic Plan Start for Messaging (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_dp_start_msg.htm&release=264.0.0&type=5 "Choose how fast messaging service plans start when the record meets the eligibility criteria.")
- [Turn on Case Dynamic Plan Context Updates (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_dp_context.htm&release=264.0.0&type=5 "Turn on automatic tracking of case field and comment updates so Service Assistant regenerates the current step of a dynamic service plan with the latest case data.")

**Component Customizations**

Customize how the Service Assistant component looks and behaves for service reps. Turn on auto-scroll and adjust the maximum component height.

- [Customize Service Assistant Component](https://help.salesforce.com/s/articleView?id=service.sp_comp_customize.htm&release=264.0.0&type=5 "Adjust component height and automatic feed scrolling on case, messaging, and voice record pages for dynamic plans.")

**Translation**

Show service plans in service reps' languages. Guidance plans and dynamic plans use different translation settings and rules, so review the details for your plan type. For dynamic plans, you also add a language parameter to your agent's Agent Script.

- [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans.")
- [Set Up Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5 "Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.")
- [Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates guidance service plans.")
- [Set Up Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_setup.htm&release=264.0.0&type=5 "Turn on Real-Time Translations to translate guidance service plans into service reps' preferred language.")

**Multiple Agents**

Route your Service Assistant agents to specific case types, business units, or other criteria with an autolaunched flow.

- [Multiple Agents in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_multiple_agents.htm&language=en_US&type=5)
- [Set Up Multiple Agents](https://help.salesforce.com/s/articleView?id=service.sp_ma_setup.htm&language=en_US&type=5)

**Case Extension Features**

Extend Service Assistant for Case with optional features that enhance service plans. Access to certain extension features varies based on your selected plan type. See [Customize Guidance Plans](https://help.salesforce.com/s/articleView?id=service.sp_extend.htm&release=264.0.0&type=5 "Customize guidance plans in Service Assistant for Case with quick actions, similar cases, and translation.").

## Capability Extensions

These features give service reps more resolution assistance beyond the service plan. They include Case Catch-Up & Insights, Service Replies, and Conversation Catch-Up. Capabilities operate independently of service plans.

- [Service Assistant Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_capability_setup.htm&release=264.0.0&type=5 "Set up optional capabilities, like Case Catch-Up & Insights and Service Replies, that give service reps more resolution assistance in the Service Assistant component.")
- [Service Assistant Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_capability.htm&release=264.0.0&type=5 "Extend Service Assistant with optional capabilities that give service reps more resolution assistance in the component in addition to a service plan.")