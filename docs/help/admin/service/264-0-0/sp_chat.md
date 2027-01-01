---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc8350c40877d6a49b196a5cf58e3583ebdca4a81b66c0e58dc6d250d6c4500c
title: Agent Chat for Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0727a78c2976b4bdac368b5494d85918070bb49291374d00712b96bdcafb1fe
description: Agent chat gives service reps a conversational way to ask Service Assistant questions, look up knowledge, and run actions in the Service Assistant component as they work on a record.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Agent Chat for Service Assistant

Agent chat gives service reps a conversational way to ask Service Assistant questions, look up knowledge, and run actions in the Service Assistant component as they work on a record.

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
            <a name="sp_chat__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_chat__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice.</td>

        </tr>
      </tbody>
    </table>

- [Agent Chat Overview](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5)
- [Agent Chat Framework](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5)
- [Agent Chat and the Component Feed](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5)
- [Agent Chat in Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5)
- [Agent Chat in Guidance Plans](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5)
- [Access, Activation, and Setup](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5)
- [Considerations](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5)

## Agent Chat Overview

Agent chat is a capability of Service Assistant that lets service reps talk directly with the agent from a chat box at the bottom of the component. Service reps can use agent chat to look up account and contact details, request a summary of record activity or the service plan, draft and send emails, launch Agentforce Actions, and look up knowledge information on demand, all without leaving the component.

![Example of the Service Assistant chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_chat.png)

Agent chat is available in both guidance and dynamic plans, but the role it plays in the rep experience differs by plan type.

- In dynamic plans, agent chat complements the active and proactive workflow driven by Service Assistant. The plan is generating and adapting steps in real time, and agent chat gives reps a way to go deeper on any step, run an action, or get context on demand alongside that live workflow. See [Agent Chat in Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5).
- In guidance plans, the plan is static and doesn't adapt on its own. Reps carry more of the research and decision-making themselves, which makes agent chat more central to how they work. Reps rely on it to fill in gaps the checklist doesn't cover, look up information, and complete tasks that the plan steps don't execute on their own. See [Agent Chat in Guidance Plans](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&release=264.0.0&type=5).

Regardless of plan type, agent chat works within the same underlying framework.

## Agent Chat Framework

Service Assistant has built-in conversational abilities that work the same way as other Agentforce agents. By default, Service Assistant can answer questions and respond to user requests grounded in the current plan context and the record the service rep is working on. For cases, this includes the fields and objects configured in Service AI Grounding. For messaging sessions, this includes the full messaging transcript, and for voice calls it includes the call transcript. Reps can ask questions about the current step, request a plan summary, or get context about the record without any additional configuration.

Service Assistant can also go beyond the current plan and record context. In the new Agentforce Builder, abilities such as looking up account or contact details, querying CRM data, drafting emails, and answering knowledge questions are built in for guidance and dynamic plans, so you don't need to add any subagents. To tailor these subagents to your specific company needs, create a custom subagent.

For agents in the legacy builder, reps can go beyond the current plan and record context only if you add at least one standard subagent. You can add one or both of these subagents to your agent.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.31578947368421%">
          <col style="width:73.68421052631578%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71260e163">Standard Subagent</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71260e166">Role In Service Assistant</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Standard Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d71260e163 ">General CRM</td>

            <td data-label="Role In Service Assistant" class="slds-cell-wrap" style="vertical-align:top;" headers="d71260e166 ">
              <p>Lets Service Assistant answer service reps' questions using CRM data. The
                subagent includes these standard Agentforce Actions by default. These actions
                aren't directly customizable. If you need to modify the behavior of any of these
                actions, you must create a custom action based on the standard action and add it
                to your agent.</p>
              <ul>
                <li>Draft or Revise Email</li>

                <li>Get Record Details</li>

                <li>Answer Questions with Knowledge</li>

                <li>Query Records</li>

                <li>Extract Fields and Values from User Input</li>

                <li>Query Records with Aggregate</li>

                <li>Update Record</li>

                <li>Get Activity Details</li>

                <li>Identify Record by Name</li>

                <li>General FAQ</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Standard Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d71260e163 ">General FAQ</td>

            <td data-label="Role In Service Assistant" class="slds-cell-wrap" style="vertical-align:top;" headers="d71260e166 ">Lets Service Assistant answer service reps' questions based on
              information in your knowledge articles. It includes only the Answer Questions with
              Knowledge action, the same action already included in the General CRM subagent. Add
              General FAQ on its own when you want reps to look up knowledge but don't want to
              grant the broader CRM capabilities, such as querying or updating records, drafting
              emails, and getting record details, that come with General CRM. If you've already
              added General CRM, you don't need General FAQ for knowledge lookup.</td>

          </tr>
        </tbody>
      </table>

## Agent Chat in Dynamic Plans

In dynamic plans, agent chat supports the active workflow. As the plan generates steps in real time, reps can use the chat box at any point to ask questions, get clarification on a step, look up accounts or record details, or ask the agent to run an action.

Service Assistant is grounded on all interactions throughout the session, including the steps that have been generated, the actions that have been executed, the conversation history, and the record itself. For messaging sessions, record data includes the full messaging transcript, and for voice calls, the call transcript. For cases, this includes the fields and objects set in your Service AI Grounding configuration.

Because Service Assistant continuously monitors the record, adapts steps in real time, suggests relevant actions, and is grounded in the component feed, service reps can use the chat to get a summary at any point, whether mid-resolution or when joining a record that already has history.

Unlike guidance plans, dynamic plans are proactive. Service Assistant actively states what to do next, surfaces relevant knowledge, and suggests or runs actions as the record and conversation evolve, without waiting for the rep to ask. Agent chat works alongside this live workflow. What a rep does in chat, such as running an action or gathering record details, becomes context that the next generated step adapts to.

Reps can also use the chat to steer which subagent guides the plan. As the customer's intent changes, Service Assistant can switch to a different subagent and then switch back when the new issue is resolved. When it doesn't switch back on its own, a rep redirects it through the chat, such as "Let's go back to the original issue." See [Service Plan Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&type=5&language=en_US).

Dynamic plans advance steps automatically. When a step is completed with an action, Service Assistant advances to the next step. For any step that isn't automated by an action, Service Assistant tells service reps which tasks to complete. After completing the tasks, service reps tell Service Assistant in the chat that the current step is done, such as by entering Step complete or Confirmed. For steps that aren't automated, Service Assistant uses language such as "Once confirmed, let me know so we can proceed" to prompt service reps to continue the workflow manually.

![Example of using chat to work steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_chat_dp.png)

## Agent Chat in Guidance Plans

In guidance plans, agent chat is optional and you turn it on manually from the Service Assistant Setup page. After you turn it on, the chat box shows at the bottom of the Service Assistant component.

![Example of the Service Assistant chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_chat_guidance_plan_enable.png)

As in dynamic plans, reps can use agent chat to ask questions, request knowledge on demand, run Agentforce Actions, or ask for a summary of activity. Because agent chat is integrated with the guidance plan checklist, Service Assistant is grounded in the rep's progress through the plan, including which steps are marked complete, the conversation history in agent chat, executed actions, and the case record fields and objects configured in Service AI Grounding.

![Example of the Service Assistant chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_chat_guidance_plan.png)

When fields or objects set in your Service AI Grounding configuration are updated in the record, reps can reflect the latest data in the service plan by selecting **Redraft Plan** or by asking agent chat directly, "What are the latest updates for the record?"

Because guidance plans are static, Service Assistant isn't proactive and doesn't actively state what steps to take, surface knowledge information, or suggest actions. If reps want assistance with a specific step or want to complete tasks such as looking up knowledge information, querying records, or running an action, they use agent chat. In the new builder, these abilities are built in. For agents in the legacy builder, add the General CRM subagent to your agent.

Service reps can't use the chat to ask Service Assistant to mark steps as complete or redraft the plan. They complete these tasks manually.

## Agent Chat and the Component Feed

Agent chat is available as soon as the rep opens the record. For both guidance and dynamic plans, plan generation is controlled by your eligibility criteria, and the Service Plan card can take up to a minute to show. Agent chat is always available once the record is opened, so reps can start using the chat right away, such as asking for account or contact details, before the Service Plan card shows in the component.

Every chat interaction is saved to the component feed, including questions asked, knowledge lookups, and requests to run agent actions. Service Assistant is grounded in every interaction in the component feed. How Service Assistant uses the feed depends on the plan type.

For dynamic plans, any chat that a rep enters before the Service Plan card shows in the component and before the rep selects **Start Plan** becomes a grounding source for the service plan. For example, if a rep asks how to get started resolving the record before the Service Plan card shows, and Service Assistant states what to do, that interaction is saved to Service Assistant's memory. When the rep selects **Start Plan**, the plan picks up from any steps the rep completed before the Service Plan card showed. For Service Assistant to skip those steps, the rep must confirm that they already completed the steps. Otherwise, the first step in the plan can repeat the step the rep already completed.

For guidance plans, Service Assistant doesn't generate the checklist steps from any work or interactions that took place before the Service Plan card shows in the component or before a service rep selects **Draft Plan**. Service Assistant uses the component feed only as context to summarize the work completed in the plan, such as the questions a rep asked to look up knowledge, the actions they ran, and any steps they checked off. The plan itself isn't generated from any work completed before the Service Plan card shows or a plan is drafted.

The feed persists after a rep finishes working the record. What happens to the chat box when the record is done depends on the channel.

- For cases, closing a case doesn't end the service plan. Service Assistant and the agent chat stay available until the case is deleted. For dynamic plans, if a grounded case field or record is updated, Service Assistant can propose new steps. During that time, service reps can complete wrap-up tasks using the chat, such as asking for a summary, drafting a follow-up email, or asking knowledge questions. All interactions are saved to the component feed, and the full feed history is available to view.
- For messaging sessions, the service plan ends when the session ends, so Service Assistant no longer provides proactive, step-by-step assistance. But Service Assistant and the chat box stay available for about 24 hours after the session ends. During that time, service reps can complete wrap-up tasks such as asking for a summary, drafting a follow-up email, asking knowledge questions, running actions, or getting general help using the chat. All interactions are saved to the component feed.

## Access, Activation, and Setup

Agent chat is available only with the Adaptive Experience Add-On license. If you have only the Service Planner Add-On license, contact your Salesforce account executive. Accessing and using agent chat requires no additional permissions beyond the standard Service Assistant permissions.

For dynamic plans, agent chat is turned on by default when you turn on dynamic plans for Case, Messaging Session, or Voice Call from the Service Assistant Setup page.

For guidance plans, agent chat isn't turned on by default. To turn it on, go to the Service Assistant Setup page and turn on the feature from the Case tab. After it's turned on, the chat box shows in the component for all reps with access to Service Assistant.

By default, agent chat is grounded in the current plan and record. In the new Agentforce Builder, reps can also look up account and contact details, query CRM data, draft emails, and answer knowledge questions without any added subagents. For agents in the legacy builder, add the General CRM subagent, the General FAQ subagent, or both to your agent.

## Considerations

- Service Assistant isn't grounded on other Service Assistant capabilities. Agent chat doesn't have context from Case Catch-Up & Insights or Service Replies. Each capability operates independently in the Service Assistant component. The service plan steps aren't grounded on those capabilities, and reps can't use the chat box to ask about the content in the insights card or a service reply.
- When multiple service reps work the same record, all reps see the same agent chat thread. The conversation is tied to the record, not the individual rep. Any messages sent, actions executed, or responses generated in agent chat are visible to all reps working the record in real time.
- For agents in the new Agentforce Builder, Service Assistant translates dynamic plans, including agent chat responses, into each service rep's preferred language. See [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans."). Guidance plans are also translated. See [Service Assistant Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation&language=en_US).
- For agents in the legacy builder, reps can interact with the agent only within the scope of the current plan and record context unless you add a standard subagent. Tasks such as looking up account details, querying records, or drafting emails require one.
- In guidance plans, Agentforce Actions and Quick Actions serve different purposes. Quick Actions show as buttons directly in plan steps and are always visible to reps as part of the checklist. Agentforce Actions aren't surfaced in the guidance plan and are available only through agent chat by the service rep specifically asking to execute an action. Reps can't invoke Quick Actions from the agent chat box, but Service Assistant has context of any Quick Actions completed in the steps.