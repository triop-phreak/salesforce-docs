---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7547373cca1baac2237454c8b79077fb39cbba2f4398a5f5d193c26f46dbbdeb
title: Service Assistant Agent, Component, and Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_plan_ui_capbilites.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49002ecc20942cef805a186eb073beafda7385fe20e3b1bcb2fc428745737856
description: Learn about the Service Assistant component, where service reps work through a service plan and receive additional resolution support with agent chat and optional capabilities.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Assistant Agent, Component, and Capabilities

Learn about the Service Assistant component, where service reps work through a service plan and receive additional resolution support with agent chat and optional capabilities.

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
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Service Assistant for Case with guidance and dynamic plans</li>

              <li>Service Assistant for Messaging</li>

              <li>Service Assistant for Voice</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- [Service Assistant Agent, Component, and Plans](https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&release=264.0.0&type=5)
- [Agent Chat](https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&release=264.0.0&type=5)
- [Service Assistant Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&release=264.0.0&type=5)

## Service Assistant Agent, Component, and Plans

Service reps receive issue resolution assistance in the Service Assistant component, a Lightning web component that shows as a panel on the case, messaging, or voice record pages. The component is powered by the Service Assistant agent, the proactive AI agent on the record. The agent monitors the record in real time to provide step-by-step resolution guidance with a service plan. It also executes a set of optional capabilities that help service reps resolve issues.

Together, the agent, the panel component, and its capabilities form the core parts of Service Assistant.

- **AI Agent, Plans, and Capabilities**: Service Assistant is a proactive AI agent that guides service reps through issue resolution in real time with a service plan. A service plan is the core capability of Service Assistant that provides step-by-step guidance grounded in the record data and your grounding sources, such as knowledge articles. Service Assistant monitors the record throughout its lifecycle and updates the plan as the record changes. To give reps more support, you can extend Service Assistant with optional capabilities, such as Case Catch-Up & Insights and Service Replies. Service Assistant orchestrates the service plan and these capabilities together in real time.
- **Agent Panel & Component**: Service Assistant is contained within a Lightning web component as an agent panel on the case, messaging, or voice record pages. The component is the surface layer where service reps work with the Service Assistant agent to receive resolution guidance through a service plan. The component surfaces any Service Assistant capabilities you turn on, each as its own card. The agent panel also has an agent chat box where service reps can receive on-demand support from Service Assistant, such as asking questions about record details, looking up knowledge, and running actions.
- **Adaptive Experience**: The agent, the component, and the capabilities you turn on make up the Adaptive Experience. Because the agent monitors the record, updates the service plan in real time, and proactively surfaces capabilities, Service Assistant provides an adaptive, real-time issue resolution experience for service reps.

Here’s an overview of the component UI with a service plan. Because the service plan is the core feature of Service Assistant, it provides a cohesive overview of how the component works. The UI shown is the same for Service Assistant for Case, Messaging, and Voice.

![The Service Assistant panel with the service plan, plan steps, and agent chat.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_ui.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:35.21126760563381%">
          <col style="width:64.7887323943662%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68950e142">Part</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68950e145">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Part" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e142 ">Service Assistant Panel (1):</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e145 ">Contains both the service plan interface and the agent chat. It's a central
              workspace where service reps get resolution guidance through a service plan. Service
              reps can receive additional support through capabilities, such as Case Catch-Up
              &amp; Insights and Service Replies, that show as cards alongside the service plan.
              See examples in <a href="https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&amp;release=264.0.0&amp;type=5">Service Assistant Capabilities</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Part" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e142 ">Service Plan and Capability Cards (2):</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e145 ">
              <p>The service plan shows as a card in the center of the panel. Each capability
                you turn on also shows as its own card in the component.</p>
              <p>Service Assistant
                supports two plan types.</p>
              <ul>
                <li><strong>Guidance plans</strong>: Provide a static checklist of steps that a service
                  rep works through and that don't update in real time. Guidance plans are
                  available for cases only.</li>

                <li><strong>Dynamic plans</strong>: Provide a real-time, conversational workflow where
                  Service Assistant actively guides service reps through issue resolution,
                  adapts as the record changes, and launches agent actions. Dynamic plans are
                  available for cases, messaging sessions, and voice calls.</li>

              </ul>
              <p>Service reps first see a service plan summary that describes the issue and
                gives an overview of the suggested resolution pathway. The summary UI is the same
                for both guidance and dynamic plans. However, for guidance plans, service reps
                select <strong class="uicontrol">Draft Plan</strong> to receive a static checklist of steps
                that fills the center of the panel. For dynamic plans, service reps select
                <strong class="uicontrol">Start Plan</strong> to begin a step-by-step, conversational
                walkthrough of the service plan.
              </p>
              <p style="margin-bottom:0;">For Service Assistant for
                Voice, there’s no Start Plan button. The plan starts automatically by default. You
                can also turn on the same experience for Service Assistant for
                Messaging by turning on Start Plans Automatically from the Messaging section of
                the Setup page. Service Assistant for Case always shows a Start Plan button.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Part" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e142 ">Service Plan Steps (3):</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e145 ">
              <p>Service Assistant creates a service plan based on the latest record data, sub
                agent instructions, and knowledge articles. How the plan updates depends on the
                plan type and the record type.</p>
              <ul>
                <li>For guidance plans, Service Assistant provides a static, checklist-style plan
                  organized into phases. The plan doesn't update in real time. To incorporate
                  record updates, a service rep selects <strong class="uicontrol">Redraft Plan</strong>. See
                  an example guidace plan in the next section. </li>

                <li>For dynamic plans, Service Assistant provides a real-time, conversational
                  workflow that adapts each step to the evolving record data.</li>

                <li>For cases, Service Assistant grounds the plan in the record data through
                  Service AI Grounding. When the fields and objects set in your Service AI
                  Grounding configuration are updated:<ul>
                    <li>Dynamic plans update their steps in real time.</li>

                    <li>Guidance plans don't update in real time. Instead, the plan shows the
                      <strong class="uicontrol">Redraft Plan</strong> button for a service rep to redraft
                      the plan.
                    </li>

                  </ul>
                </li>

                <li>For messaging sessions and voice calls, Service Assistant grounds the plan in
                  the entire chat and call transcript and proposes new steps as the conversation
                  evolves. Messaging and voice only support dynamic plans.</li>

              </ul>
              <p style="margin-bottom:0;">For more details in <a href="https://help.salesforce.com/s/articleView?id=service.sp_plan_processing.htm&amp;release=264.0.0&amp;type=5" title="Learn how Service Assistant processes record data to create service plans.">Service Assistant Record Processing</a> and <a href="https://help.salesforce.com/s/articleView?id=service.sp_record_data.htm&amp;language=en_US&amp;type=5" target="_blank">Grounding with Record Data</a>. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Part" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e142 ">Agent Chat (4-5):</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e145 ">
              <p>Agent chat facilitates two-way collaboration between the service rep and Service
                Assistant, where service reps can ask questions, request knowledge information,
                and launch actions, such as drafting an email.</p>
              <p>Agent chat is available for both guidance plans and dynamic plans. The chat is
                turned on by default for dynamic plans. To turn it on for guidance plans, select
                <strong class="uicontrol">Chat with Service Assistant</strong> on the Service Assistant
                Setup page.
              </p>
              <p>Every interaction is saved to the plan history and component feed, so Service
                Assistant stays aware of the full conversation, including the actions it surfaced
                or executed and the knowledge information it presented.</p>
              <p style="margin-bottom:0;"> See <a href="https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&amp;type=5&amp;language=en_US" target="_blank">Agent Chat for Service Assistant</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Part" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e142 ">Component Feed History (6):</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d68950e145 ">
              <p>Component feed history shows the full interaction between the service rep and
                Service Assistant, including the plan summary, each step, the actions surfaced or
                executed, and the knowledge information presented. Service Assistant is grounded
                in this feed, so it stays aware of everything that happened while working on the
                record.</p>
              <p>The component also shows other capabilities that extend Service Assistant when
                they're set up and turned on, such as Case Catch-Up &amp; Insights and Service
                Replies. </p>
              <p style="margin-bottom:0;">Capabilities are shown in the feed, but they aren't tracked or referenced by
                Service Assistant. Service Assistant doesn’t ground service plans on any
                information provided by capabilites, and service reps can’t ask service assistant
                questions about the capability information using the agent chat. See examples in
                <a href="https://help.salesforce.com/s/articleView?id=service.sp_plan_ui_capbilites.htm&amp;release=264.0.0&amp;type=5">Service Assistant Capabilities</a>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Guidance Plans UI

A guidance plan uses the same component layout as a dynamic plan, with one difference in how the plan is created. The plan summary works the same way: Service Assistant summarizes the record and gives an overview of the suggested resolution pathway. Instead of selecting **Start Plan**, a service rep selects **Draft Plan** to generate the full checklist at once, and selects **Redraft Plan** to update it. Guidance plans are supported for cases only.

A guidance plan is static, and Service Assistant is reactive. It responds only when a service rep asks for help through the agent chat. It doesn't proactively propose knowledge articles, actions, or other content in the component feed. This behavior differs from a dynamic plan, where Service Assistant proactively surfaces guidance, knowledge, and actions in the feed as the record changes.

The agent chat and the component feed aren't turned on by default for guidance plans. To use them, turn on **Chat with Service Assistant** from the Service Assistant Setup page.

Along with the checklist of steps, a guidance plan can surface these features in the component. All features are optional. See [Extend Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_extend.htm&type=5&language=en_US).

- Knowledge sources: Steps created from knowledge articles are cited with a number at the end of the step, such as \[1\]. The numbers link to a Sources section at the bottom of the component that lists every article used to create the plan. See [Grounding Service Assistant with Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_knowled_topics.htm&release=264.0.0&type=5 "Use Agentforce Data Libraries to ground Service Assistant in your knowledge.").
- Quick actions: Buttons within a plan step that let a service rep complete a task without leaving the component, such as changing the case status or summarizing the case. See [Grounding with Quick Actions](https://help.salesforce.com/s/articleView?id=service.sp_qa.htm&release=264.0.0&type=5 "Learn our recommended best practices for implementing quick actions in guidance plans so you can create automated and actionable service plans.").
- Similar cases: A list of cases related to the active case, shown at the bottom of the component. The list is a reference tool only. The cases aren't used to ground the plan. See [Set Up Similar Cases](https://help.salesforce.com/s/articleView?id=service.sp_sc_ov.htm&release=264.0.0&type=5 "Show a list of similar cases in a service plan that service reps can review for context while working on a case.").
- Translation: Guidance plans support translation into the service rep's preferred language through Real-Time Translations. See [Service Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates guidance service plans.").

![A guidance plan with quick actions, knowledge citations, and similar cases.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_features_ov2.png)

## Agent Chat

Agent chat provides a conversational interface in the Service Assistant component to provide direct collaboration between service reps and the Service Assistant agent. Available for both guidance and dynamic plans, this feature lets service reps ask questions, request summaries of the record or service plan, look up knowledge base information, and launch Agentforce actions.

The agent chat is grounded in the entire record history and all component feed activity, such as the service plan steps, actions executed, and the conversation history between Service Assistant and the service rep. This grounding gives service reps a quick way to ask for a summary of the plan and the record.

For dynamic service plans, agent chat is turned on by default for cases, messaging, and voice. For guidance plans, manually turn on agent chat from the Case tab of the Service Assistant Setup page.

In the new Agentforce Builder, agent chat includes general tasks, such as querying other records, surfacing actions on demand, and sending emails, without any added subagents. For agents in the legacy builder, add the General CRM subagent to enable these tasks.

Find more details in [Agent Chat for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&type=5&language=en_US).

## Service Assistant Capabilities

Based on the record data and the capabilities you turn on, Service Assistant executes the relevant capabilities directly in the component, alongside the service plan. Each capability is set up independently, so you can choose which capabilities you want to use and each capability shows as its own card in the component.

[Case Catch-Up & Insights](https://help.salesforce.com/s/articleView?id=service.sp_ccui.htm&language=en_US)

Case Catch-Up generates a summary of the case history with key insights: a customer engagement summary, an account summary, customer sentiment analysis, and a case health score. The capability gives service reps immediate context on the case right as they start working on the issue. This capability is available for cases only and shows as a collapsible card above the service plan.

![Service plan with Case Catch-Up & Insights](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_ui_sp_ccui.png)

[Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sr.htm&language=en_US)

The general Service Replies feature is available directly in the Service Assistant component alongside the service plan. The feature surfaces AI-generated suggested reply cards in the component during active messaging sessions. Service reps can post or edit a reply before sending it to the customer.

![Service Replies with service plan steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_sr\(2\).png)

If you have an existing Service Replies implementation, you only need to turn on Service Replies for Service Assistant on the Service Replies Setup page. When you turn on the feature, Service Replies are only surfaced in the Service Assistant component. The standard Service Replies component is disabled.

Service Replies and service plans operate independently. Suggested replies aren't used as grounding for service plans, and plan steps aren't used to generate suggested replies. When a service rep posts a reply, it enters the conversation and becomes available as context for future plan steps. See [Service Replies for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sr.htm&language=en_US).