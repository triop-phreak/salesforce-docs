---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a4963caa06f596b3e32cf97ad70c794c4529b0e68f47f4c6ec5e7e21fdbf58d
title: Service Replies for Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_sr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_sr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d69093c66166fd40c6f1c94eefcc0875baebf0e26b7f769198e74ed10d38a917
description: Service Replies gives service reps AI-suggested replies directly in the Service Assistant component during a messaging session.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Replies for Service Assistant

Service Replies gives service reps AI-suggested replies directly in the Service Assistant component during a messaging session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="sp_sr__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_sr__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Messaging</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case and Voice</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This section provides reference guidance for Service Replies in Service Assistant. Setup guidance is provided in [Set Up Service Replies for Service Assistant (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_sr_setup.htm&release=264.0.0&type=5 "Turn on Service Replies for Service Assistant for Messaging to have Service Replies populate directly in the Service Assistant component alongside the service plan steps.").

Service Replies is a capability of Service Assistant for Messaging that gives service reps AI-generated suggested chat replies during active messaging sessions. Service Replies show as cards in the Service Assistant component alongside the service plan.

![Service Replies shown in the Service Assistant component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_sr.png)

In Service Assistant, Service Replies works the same way as the general Service Replies feature. Proposed replies are generated automatically as the conversation progresses, each reply contains a source citation, and buttons let you post or edit the reply before sending it. Service reps don't need to take any action in the Service Assistant component to have Service Replies show.

Service Replies works as a standalone capability within Service Assistant. You don't need to complete the general Service Assistant setup, including creating an agent. For the requirements and more details, see [Activation and Setup](https://help.salesforce.com/s/articleView?id=service.sp_sr.htm&release=264.0.0&type=5).

## How Service Replies and Service Plans Work Together

Service Replies show as cards in the Service Assistant component alongside the plan steps. Service Replies start with the customer's first message, before any plan steps show, because service plans start only after the chat contains enough context to identify the issue. Proposing replies as the messaging session initiates lets service reps start helping the customer right away.

Both the plan steps and Service Replies are actively proposed as the conversation progresses, and each reply is stored in the component feed. If new information enters the transcript that changes a reply, a new reply is shown alongside the previous one.

![Service Replies shown in the component alongside service plan steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_sr_workflow.png)

Although both are proposed in parallel, Service Replies and service plans operate independently, and neither has direct context of the other.

- Service Replies draw context from one of two grounding paths that you select in Service Replies Setup. Choose either the live messaging conversation, via prompts that you configure, or a knowledge article from a configured data library. Only one grounding path can be active at a time.
- Service Replies don't receive context from any plan steps or the chat feed between the service rep and Service Assistant.
- Service Assistant doesn't receive context from the replies proposed in the component. However, when a service rep posts a service reply to the customer, that message becomes part of the conversation transcript. Service Assistant grounds on that information and uses it as context for creating the next plan step.

## Activation and Setup

Service Replies works as a standalone capability within Service Assistant. You don't need to complete the general Service Assistant setup, including creating an agent. The requirements for activating the capability are that:

- Service Assistant for Messaging is turned on from the Messaging tab of the Service Assistant Setup page.
- The Service Assistant Lightning web component is added to the record page.
- The general [Service Replies Setup](https://help.salesforce.com/s/articleView?id=service.reply_recs_generative_ai_chat_set_up.htm&type=5&language=en_US) is complete.

When the requirements are met, turn on Service Replies for Service Assistant in the Service Replies Setup page. See [Set Up Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_sr_setup.htm&language=en_US).

Settings such as configuring the Service Replies prompt templates, adding a data library, and configuring pause behavior are inherited into Service Assistant. There are no prompt templates created specifically for Service Assistant.

Service Replies are translated. The Service Assistant component, plan steps, chat feed, and agent actions surfaced in the component aren't translated.

## Permissions and Licensing

Service Replies in Service Assistant is only available with Agentforce for Service or Agentforce 1 licenses. If you have an Einstein for Service license and want to use the capability, contact your Salesforce account executive. In addition, access to the feature is only available with the Service Planner and Adaptive Experience add-ons.

The capability requires these permissions, which are in addition to the mandatory Service Assistant permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">User License</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Required Permissions</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant Admin</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Salesforce</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Service Replies User</li>

                <li>Prompt Template Manager</li>

                <li>Data Cloud Architect*</li>

              </ul>
              <p style="margin-bottom:0;">* Only required if you ground Service Replies with a data library.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Service Rep</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Salesforce</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Service Replies User</li>

                <li>Prompt Template User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ServicePlanner User (the agent user)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Einstein Agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>
                  <p>Service Replies User</p>
                </li>

                <li>
                  <p>Prompt Template User</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Billing and Consumption

Service Replies doesn't draw down flex credits when you choose to generate service replies using the Service Replies prompt templates. In addition, posting or editing a service reply from Service Assistant doesn't draw down flex credits.

However, if you ground Service Replies with a data library, each suggested reply that surfaces in the component searches the data library and retrieves matching content. This search draws down your Data 360 credits. Flex credits aren't drawn down.

## Considerations for Service Replies in Service Assistant

- Service Replies are proposed only during active messaging sessions. When the messaging session and service plans end, Service Replies also stop, and the Service Assistant component is disabled. The reply cards remain saved in the component feed as a historical record.
- Service replies in the component don't auto-collapse. When a new reply is generated, the previous reply doesn't collapse. Service reps must collapse each reply manually.
- Service Replies settings, including prompts, grounding configuration, and pause behavior, are configured in the standard Service Replies Setup page and are inherited by Service Assistant. No configuration is required in Service Assistant other than turning the feature on and assigning the required permissions.
- Service Replies are translated. The Service Assistant component, plan steps, chat feed, and agent actions surfaced in the component aren't translated.
- If you have multiple Service Assistant agents configured for messaging, the Service Replies configuration applies to all agents.
- Service Replies and the Service Assistant agent each use their own data library. You configure the Service Replies data library in Service Replies Setup, and it generates suggested replies. You assign the Service Assistant agent's data library to the agent, and it creates plan steps. You can use the same data library for both features or use a different one for each.
- Service Replies prompt templates are configured in Service Replies Setup and apply only when generating suggested replies. The templates can reference the messaging conversation and knowledge articles, but they don't have access to plan steps or Service Assistant agent instructions.