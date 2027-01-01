---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11258c0d936000534b29dd9e803f589f1a8bff6d6efde82dab71996980d5a0ed
title: Customize Guidance Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_extend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ef0db414b916076531e81187981b21f546a329f0eab1b4fac87abdcfacfd3bb
description: Customize guidance plans in Service Assistant for Case with quick actions, similar cases, and translation.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Customize Guidance Plans

Customize guidance plans in Service Assistant for Case with quick actions, similar cases, and translation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- [Make Guidance Service Plans Actionable with Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_extend.htm&release=264.0.0&type=5)
- [Provide Additional Case Context with Similar Cases](https://help.salesforce.com/s/articleView?id=service.sp_extend.htm&release=264.0.0&type=5)
- [Translate Guidance Plans](https://help.salesforce.com/s/articleView?id=service.sp_extend.htm&release=264.0.0&type=5)

Guidance plans are available only for Service Assistant for Case. Customize them with optional features that show quick action buttons in plan steps, list similar cases, and translate the plan into the service rep's language. Permissions vary by feature, and each feature's reference guide and setup steps list the required permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:40%">
        <col style="width:40%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" id="sp_extend__d17998e145" style="vertical-align:top;">Optional Features</th>
          <th scope="col" class="slds-cell-wrap" id="sp_extend__d17998e148" style="vertical-align:top;">Description</th>
          <th scope="col" class="slds-cell-wrap" id="sp_extend__d17998e151" style="vertical-align:top;">Reference Guide and Setup Steps</th>
        </tr>
      </thead>
      <tbody>

        <tr class="">
          <td data-label="Optional Features" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e145 ">Quick Action Grounding</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e148 ">Adds buttons to guidance plan steps that let service reps complete a task without
            leaving the step, like changing the case status or summarizing a case. Agent actions
            aren't supported in guidance plans. Reps can use agent actions only through agent chat.
            For more details, see the following section.</td>

          <td data-label="Reference Guide and Setup Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e151 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&amp;type=5&amp;language=en_US" target="_blank">Grounding with Quick Actions</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_qa_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Quick Actions</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Optional Features" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e145 ">Similar Cases</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e148 ">
            <p>Shows a list of similar cases in a service plan that service reps can review for
              context while working on a case.</p>
            <p style="margin-bottom:0;">The list serves only as a reference guide for service reps to provide additional
              context while they work an active case. The listed cases aren't used as grounding
              sources during the creation of a service plan.</p>
          </td>

          <td data-label="Reference Guide and Setup Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e151 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_sc_ov.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Similar Cases</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_sc_dc1.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Similar Cases for Data Cloud
                  One</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Optional Features" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e145 ">Translation</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e148 ">
            <p style="margin-bottom:0;">Translates guidance plans into a service rep's preferred language. Guidance
              plans have a separate translation setup from dynamic plans.</p>
          </td>

          <td data-label="Reference Guide and Setup Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="sp_extend__d17998e151 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&amp;release=264.0.0&amp;type=5" title="Learn how and when Service Assistant translates guidance service plans.">Guidance Plan Translation</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=service.sp_translation_setup.htm&amp;release=264.0.0&amp;type=5" title="Turn on Real-Time Translations to translate guidance service plans into service reps' preferred language.">Set Up Guidance Plan Translation</a></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Make Guidance Service Plans Actionable with Quick Actions

Quick actions show as buttons in guidance plan steps for service reps to launch workflows and complete tasks directly in a plan step, like sending an email or closing a case.

Quick actions are supported in guidance plans only. Because guidance plans are static, Service Assistant doesn't automatically surface agent actions in plan steps like it does in dynamic plans. Instead, quick actions give your service reps buttons to launch workflows directly in a plan step.

Your reps can still use agent actions with guidance plans if you turn on Chat with Service Assistant on the Service Assistant Setup page. From the chat, reps can ask Service Assistant to run an agent action, but Service Assistant doesn't launch actions on its own. Service reps have to ask. See [Agent Chat](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&type=5&language=en_US) and [Grounding with Agent Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&type=5&language=en_US).

![Summarize case quick action launching the case summary workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_qa_review_doc.png)

You set up standard and custom quick actions on the Buttons, Links, and Actions Setup page for the Case object. You configure and manage all your quick actions for Service Assistant with the Quick Actions Manager in the Agentforce Builder. The Quick Actions Manager is available only for Service Assistant.

![Quick action selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_qa_manager.png)

All your Case object quick actions (standard and custom) show in the Quick Actions Manager automatically when they're added to your case layout. The manager provides a two-step setup process for integrating your quick actions with Service Assistant. You select which quick actions you want available in Service Assistant and then add them to your subagents. Then you provide an instruction for each quick action.

Quick action instructions are clear and direct statements that define what the action does and when it's used for a particular scenario, case, or business process. These instructions provide Service Assistant the information it needs to determine when quick actions are most relevant to show in the steps of a service plan. You can assign one or more quick actions to subagents, and one or more quick actions can surface in a plan step. See [Guidelines for Creating Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa_gbp.htm&release=264.0.0&type=5 "Review our recommendations for setting up your quick actions in Service Assistant.").

To get you started, we provide two quick action instructions for these standard Case object quick actions. You can use these instructions as they are or modify them to fit your specific needs. Manually add these instructions to each quick action, and add the quick actions to your case page layout.

Send Email

Drafts and sends an email to a specified recipient directly from a service plan step. Use the email for customer communications, such as providing status updates, conveying resolution details, and requesting or supplying additional information during case management or follow-up.

Close Case

Closes the case when all required steps to resolve issues are completed and no further action is needed. Closing the case formally concludes the support process, and no additional steps can be performed.

## Provide Additional Case Context with Similar Cases

Service reps receive additional guidance when working a service plan with a list of similar cases that appears at the bottom of the component. This list serves only as a reference tool to provide extra context and support. The listed cases aren't used as grounding sources for creating the service plan.

Configuring this feature requires several setup steps in Data 360. Create a search index and data retriever to ingest and index your historical case data. We walk you through a general configuration that uses the subject and description fields so that Service Assistant retrieves cases that are relevant to the active case the service rep is working. You can adjust our sample configuration to include custom case fields and limit the search to a particular date range. You can also use an existing retriever if it has your indexed case data, but be sure to review the setup steps as we outline specific settings for your search index. See [Set Up Similar Cases](https://help.salesforce.com/s/articleView?id=service.sp_sc_ov.htm&type=5#sp_sc_ov&language=en_US).

To help ease your setup, each setup step has a video that demonstrates and guides you through the setup steps. The videos don't contain audio. Find the full video playlist here: [Similar Cases Setup Videos](https://salesforce.vidyard.com/watch/dJsjiVKd2WMd3qw28HEcu4). Hover over the top-left corner of the video to see the video library.

![List display](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_sc_list_display.png)

## Translate Guidance Plans

Guidance plans have their own translation setup, which is separate from the setup for dynamic plans. The Agent Default Language and Agent Allowed Languages settings in the agent template's language settings don't apply to guidance plans. For dynamic plans, see [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans.").

Guidance plans use [Real-Time Translations](https://help.salesforce.com/s/articleView?id=service.real_time_translations_intro.htm&type=5&language=en_US) to translate all text in the component from your company's preferred language into the service rep's preferred language. All text is automatically translated when service reps:

- Open a new case and a case summary is drafted.
- Draft or redraft a service plan.
- Open a case that has a plan with either a case summary or a drafted service plan.

Service Assistant supports the same languages as Real-Time Translations. See [Real-Time Translations](https://help.salesforce.com/s/articleView?id=service.messaging_translate_2.htm&type=5&language=en_US). This feature is supported only with the Agentforce for Service or Agentforce 1 add-on licenses, and service reps need the Service Plan Translation permission set. Customers with an Einstein for Service license who want to use translation can contact their account executive.

- Reference guide: [Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates guidance service plans.")
- Setup steps: [Set Up Guidance Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_setup.htm&release=264.0.0&type=5 "Turn on Real-Time Translations to translate guidance service plans into service reps' preferred language.")

![A guidance plan translated into French in the Service Assistant component, showing the plan summary before and after the plan is drafted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_translation_2.png)