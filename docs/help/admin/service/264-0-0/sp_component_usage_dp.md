---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44ca03aea1d1dd2fd606ecfe789df7657c9f51462af3bac9aadfc8bad8c4f749
title: Work with Dynamic Plans in Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_component_usage_dp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c022af20a9359a93f496087e35bb8a3ea38f9bb73b461a499d4be7ae9b7dbc2
description: Learn how service reps work with dynamic service plans for case, messaging, and voice.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Work with Dynamic Plans in Service Assistant

Learn how service reps work with dynamic service plans for case, messaging, and voice.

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
            <a name="sp_component_usage_dp__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_component_usage_dp__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case. Messaging, and Voice </td>

        </tr>
      </tbody>
    </table>

- [How Dynamic Plans Work](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [Eligibility Check](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [Agent Assignment and Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [Plan Initiation and Start](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [Work a Plan](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [Using the Agent Chat and Component Feed](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [End a Plan](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)
- [Translation](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5)

## How Dynamic Plans Work

A dynamic plan is a real-time, conversational workflow that guides a service rep through resolving a case, messaging session, or voice call one step at a time. For each step, Service Assistant runs a new search of your grounding sources against the record data, so each step reflects the current context of the record. Reps don’t draft, redraft, or sync a dynamic plan. The plan adapts on its own.

Service Assistant monitors the record throughout its lifecycle. From the moment a rep opens a record to the moment it closes, every dynamic plan follows the same sequence.

- **Eligibility check**. Service Assistant checks that the record meets your eligibility criteria. See [Eligibility Check](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).
- **Agent and subagent assignment**. Service Assistant assigns an agent to the record, and the agent identifies the issue and assigns the matching subagent. See [Agent Assignment and Record Processing](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).
- **Plan initiation and start**. Service Assistant prepares the plan and then starts it. See [Plan Initiation and Start](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).
- **Working the plan**. The rep works the plan step by step, and Service Assistant surfaces knowledge and actions and tells the rep what to do next. Reps can use the agent chat to ask questions, look up knowledge, run actions on demand, and ask for summaries. See [Work a Plan](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5) and [Using the Agent Chat and Component Feed](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).
- **Plan end**. The plan ends when the messaging session or voice call ends. Closing a case doesn’t end the plan. Service Assistant and the chat box stay active so reps can complete wrap-up tasks, and the feed history stays visible. For case, they stay active until the case is deleted. For messaging and voice, they stay active for about 24 hours. See [End a Plan](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).

From the moment a rep opens an eligible record until the plan summary or first step shows, Service Assistant is processing the record. During this time, case shows the status indicator “Service Assistant is working on it…”. Messaging and voice show “Service Assistant is listening…” until Service Assistant identifies the issue, and then “Service Assistant is working on it…” until the plan summary (messaging) or first step (voice) shows. For exceptions, see [Status Indicators](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).

The sequence is the same across record types, but what happens in each phase differs. This table compares the phases by record type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.097046413502106%">
          <col style="width:26.371308016877638%">
          <col style="width:26.371308016877638%">
          <col style="width:26.160337552742615%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e205">Service Plan Phase</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e208">Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e211">Messaging</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e214">Voice</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service Plan Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e205 ">Record Processing and Subagent Assignment</td>

            <td data-label="Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e208 ">
              <p>Service Assistant starts processing the case when the rep opens a record that meets your
                eligibility criteria.</p>
              <p style="margin-bottom:0;">Service Assistant matches a subagent to the record using the Subject and Description
                fields.</p>
            </td>

            <td data-label="Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e211 ">
              <p>Service Assistant starts monitoring the conversation when the session meets your
                eligibility criteria and the rep accepts it.</p>
              <p>When the transcript indicates a clear
                issue, Service Assistant assigns a subagent to the record.</p>
              <p style="margin-bottom:0;">During this phase, Service
                Assistant shows “Service Assistant is listening...” in the component.</p>
            </td>

            <td data-label="Voice" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e214 ">
              <p>Service Assistant starts monitoring the call when the call meets your eligibility
                criteria and the rep accepts it.</p>
              <p style="margin-bottom:0;">When the transcript shows a clear issue, Service Assistant assigns a subagent to the
                record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Plan Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e205 ">Plan Summary</td>

            <td data-label="Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e208 ">
              <p>Service Assistant generates a plan summary.</p>
              <p style="margin-bottom:0;">A status indicator shows while it generates: "Service Assistant is working on it…"</p>
            </td>

            <td data-label="Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e211 ">
              <p>Service Assistant generates a plan summary after the transcript shows a clear issue.</p>
              <p style="margin-bottom:0;">“Service Assistant is working on it…” shows while it generates the plan summary.</p>
            </td>

            <td data-label="Voice" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e214 ">
              <p>Service Assistant doesn’t generate a plan summary.</p>
              <p style="margin-bottom:0;">“Service Assistant is working on it…” shows while it generates the first step.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Service Plan Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e205 ">Plan Start</td>

            <td data-label="Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e208 ">The rep clicks <strong class="uicontrol">Start Plan</strong>.</td>

            <td data-label="Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e211 ">
              <p>The rep clicks <strong class="uicontrol">Start Plan</strong>.</p>
              <p style="margin-bottom:0;">If you select the Faster or Fastest plan speed, the plan starts automatically and the first step shows without a <strong class="uicontrol">Start Plan</strong> button.</p>
            </td>

            <td data-label="Voice" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e214 ">The plan starts automatically. Reps don’t see a <strong class="uicontrol">Start Plan</strong> button. The first
              step shows when Service Assistant identifies an issue in the call transcript.</td>

          </tr>
          <tr class="">
            <td data-label="Service Plan Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e205 ">Step Regeneration</td>

            <td data-label="Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e208 ">
              <p style="margin-bottom:0;">Service Assistant regenerates the current step when a new case email arrives, a grounding
                field changes, or someone adds or edits a comment.</p>
            </td>

            <td data-label="Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e211 ">Service Assistant regenerates the current step each time a new message
              arrives.</td>

            <td data-label="Voice" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e214 ">Service Assistant regenerates the current step each time a new transcript segment
              arrives.</td>

          </tr>
          <tr class="">
            <td data-label="Service Plan Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e205 ">Status Indicator</td>

            <td data-label="Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e208 ">
              <p>"Service Assistant is working on it…" shows when a rep opens an eligible case, clicks
                <strong class="uicontrol">Start Plan</strong>, completes a step, confirms an action, or enters a
                request in the agent chat.
              </p>
              <p style="margin-bottom:0;">It doesn’t show when a step is regenerated. See <a href="https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&amp;release=264.0.0&amp;type=5">Status Indicators</a>.</p>
            </td>

            <td data-label="Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e211 ">“Service Assistant is listening…” shows until Service Assistant identifies the issue. Then “Service Assistant is working on it…” shows while it generates the plan summary.</td>

            <td data-label="Voice" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e214 ">“Service Assistant is listening…” shows until Service Assistant identifies the issue. Then “Service Assistant is working on it…” shows while it generates the first step.</td>

          </tr>
          <tr class="">
            <td data-label="Service Plan Phase" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e205 ">Plan End</td>

            <td data-label="Case" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d63553e208 d63553e211 d63553e214 ">
              <p>The messaging session or voice call ends. Closing a case doesn’t end the plan.</p>
              <p>Service Assistant and the chat box stay active so reps can complete wrap-up tasks, such as
                creating a summary of the record, service plan, and resolution. For case, they stay active
                until the case is deleted. For messaging and voice, they stay active for about 24
                hours.</p>
              <p style="margin-bottom:0;">The details are saved to the component feed, and the history stays visible, even after Service
                Assistant and the chat box are deactivated.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Eligibility Check

Service Assistant activates and generates a service plan only for records that meet the eligibility criteria. The eligibility check runs automatically when the service rep:

- Opens the case record page.
- Accepts a messaging session and the record page opens.
- Accepts a voice call and the record page opens.

When a record is eligible, Service Assistant continues to process the record and starts plan initiation. For what reps see while Service Assistant processes the record, see [How Dynamic Plans Work](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).

If the record isn’t eligible, the component shows one of these error messages.

- A service plan isn’t available because the eligibility requirements aren’t met. Ask your Salesforce admin for details.
- This case isn’t eligible for a service plan yet. To create service plans, try a different case or ask your Salesforce admin to update the eligibility criteria.
- To create service plans, try a different messaging session or ask your Salesforce admin to update the eligibility criteria.
- To create service plans, try a different voice call or ask your Salesforce admin to update the eligibility criteria.
- To create service plans, try a different record or ask your Salesforce admin to update the eligibility criteria.

If a rep sees "Looks like you don’t have access. Ask your Salesforce admin for help.", the rep is missing a required permission. For messaging and voice, the rep also needs direct access to the eligibility flow.

For troubleshooting steps, see [Eligibility Criteria Errors](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&release=264.0.0&type=5) and [General Service Plan Errors](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&release=264.0.0&type=5).

For all records, a service rep must own the record. Service Assistant doesn’t generate a plan for a record owned by a bot user or queue. No error message shows for this scenario. Service Assistant doesn’t activate, no status indicator shows, and the component remains static.

## Agent Assignment and Record Processing

After the record passes the eligibility check, Service Assistant assigns an agent to the record. The agent then assigns a subagent. Agent assignment and record processing happen at the same time.

As soon as the agent is assigned, it reads the record details, finds the matching subagent, and starts generating the plan. If Service Assistant can’t assign an agent, reps see "An agent wasn’t assigned to the record. Ask your Salesforce admin to check the agent assignment flow and make sure all agents are activated." and the plan doesn’t start. The cause can be an agent assignment flow error or timeout, an invalid or inactive agent API name, or no matching agent with no default agent set. See [Multiple Agent Record Assignment Errors](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&release=264.0.0&type=5).

The subagent determines the guidance, instructions, and actions Service Assistant uses for the plan. For case and messaging, the subagent name shows at the top of the plan summary.

![The plan summary with the subagent name at the top.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_summary_subagent.png)

**How Service Assistant Matches a Subagent**

- **Case**: Service Assistant matches a subagent using only the Subject and Description fields. The other fields and objects set in your Service AI Grounding configuration ground the plan, but they don’t affect which subagent is matched. Every case summary begins with Service Plan Available: followed by the subagent name.
- **Messaging and voice**: Service Assistant matches a subagent using the context of the conversation transcript. If early messages don’t match a subagent, Service Assistant keeps monitoring the conversation and assigns a subagent when a later message provides a match.

If Service Assistant can’t find a matching subagent, the component shows one of these error messages instead of a summary. These messages apply to case, messaging, and voice.

- We couldn’t draft a service plan because no relevant topics exist. Ask your Salesforce admin to create one, or add more context to the item.
- We couldn’t draft a service plan because we couldn’t find any related topics. Ask your Salesforce admin to create a relevant topic, or try again.

Add a subagent for the issue. If a subagent already exists for the issue type, make sure the case Subject and Description clearly define the issue. For messaging and voice, make sure the transcript clearly states the customer’s issue. See [General Service Plan Errors](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&release=264.0.0&type=5).

**Subagent Switching**

If the customer raises a second issue, Service Assistant can switch to the subagent that matches the new issue and resolve that part of the plan. When the second issue is resolved, Service Assistant can switch back to the original subagent. If it doesn’t switch back on its own, the rep can tell it in the agent chat, such as “Let’s go back to the original issue.”

**Record Processing Errors**

Service reps can also see error messages during record processing. These messages indicate general service plan errors, such as a timeout and a record without enough information to identify the issue. For the full list of messages and troubleshooting steps, see [General Service Plan Errors](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&release=264.0.0&type=5).

## Plan Initiation and Start

After the record passes the eligibility check, Service Assistant initiates the plan and then starts it by presenting the first step.

- Initiation is when Service Assistant prepares the plan. It reads the record, assigns a subagent, and, for case and messaging, generates a plan summary that summarizes the record, the issue, and the steps to resolve it.
- For case and messaging, the plan starts when the rep clicks **Start Plan**. For voice, the plan starts automatically by showing the first step.

During plan initiation and start, the agent chat is available as soon as the rep opens the record, before the plan summary or first step shows. Reps can start asking questions right away, such as for account or contact details. If a rep chats first, the component feed starts with that conversation, and the plan summary or first step shows in the feed after it. The summary card isn’t pinned at the top of the component. See [Using the Agent Chat and Component Feed](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).

![The component feed with a chat question, the plan summary card, and the answer in order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_feed_persist.png)

**Case Plan Initiation**

Initiation begins when the eligibility check passes. Service Assistant generates the plan summary, and it shows as a card in the component feed within a few moments. The status indicator shows while the summary generates.

![The status indicator while the plan summary generates, then the plan summary with a Start Plan button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_case_indicator_status.png)

The rep reviews the plan summary and clicks **Start Plan**. The status indicator shows while Service Assistant generates the first step.

**Messaging Plan Initiation**

When the session opens, Service Assistant doesn’t generate a summary right away. It monitors the conversation and waits until the transcript contains enough context to identify the customer’s issue or intent. While it waits, the component shows “Service Assistant is listening…”. After Service Assistant identifies the issue, the component shows “Service Assistant is working on it…” while the plan summary generates.

![A messaging conversation next to the plan summary for an order refund.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_setup_msg_summary\(2\).png)

What happens next depends on the plan speed that you select.

- Standard: The summary shows a **Start Plan** button, and the rep clicks it to show the first step.
- Faster: The plan starts automatically and the first step shows after the summary. Reps see no **Start Plan** button.
- Fastest: Reps see no summary and no **Start Plan** button. The first step shows as soon as Service Assistant identifies the issue.

![A messaging plan summary followed by the first step of the plan, started automatically.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_msg_auto_start.png)

**Voice Plan Initiation**

Service Assistant doesn’t generate a summary for voice calls. It monitors the call transcript and waits until the transcript contains enough context to identify the customer’s issue or intent. Then it starts the plan automatically and shows the first step. Reps see no **Start Plan** button. The component shows “Service Assistant is listening…” until Service Assistant identifies the issue, and then “Service Assistant is working on it…” until the first step shows.

![A service plan starting automatically on a Voice Call record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_dp_vc_start.png)

**Plan Summary Errors**

For case and messaging, if Service Assistant can’t generate the plan summary, reps see one of these error messages instead. Voice has no plan summary.

- We couldn’t draft a service plan summary, but we’ll keep trying. If the issue continues, contact your Salesforce admin.
- We couldn’t draft a service plan summary. Contact your Salesforce admin for help.
- There’s not enough information to draft a service plan summary. Add more details, then check back here.

For case only, reps can also see "To create a service plan, save your changes and try again." If a plan can’t start or stops partway through, reps for all record types can see "Something went wrong. Try again. If the issue continues, ask your Salesforce admin for help." For troubleshooting steps, see [General Service Plan Errors](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&release=264.0.0&type=5).

**When a Plan Doesn’t Start**

A plan starts only when Service Assistant can identify a clear issue and match it to a subagent for that issue. If it can’t, no plan starts. A general subagent, such as "Resolve Issue," "Resolve Record," or "General Support," doesn’t result in a plan. This rule applies to case, messaging, and voice.

For case, Service Assistant uses only the case Subject and Description to identify the issue. If they don’t clearly describe an issue that matches a related subagent, the plan doesn’t start and reps see an error message.

For messaging and voice, Service Assistant uses the transcript to identify the issue. It starts a plan only when the transcript clearly shows the customer’s issue or intent and that issue matches a subagent. If the issue isn’t clear, Service Assistant keeps monitoring the conversation and the component shows “Service Assistant is listening…”. No error message shows. When a later message makes the issue clear, the plan initiates.

There’s no standard number of messages that’s enough. A plan starts sooner when the customer states the issue clearly in complete messages. A plan can take longer to start when the customer breaks the issue across many short messages, changes topics, or never states the problem directly.

For voice, how soon the plan starts also depends on your telephony model and transcript processing time. Background noise, crosstalk, poor audio, or unclear speech can produce an inaccurate transcript, which can delay or prevent the plan from starting.

If a plan doesn’t start, the rep can ask the customer to restate the issue and then check back.

Even when a plan doesn’t start, reps can still use the agent chat to look up knowledge related to the issue and run any relevant actions.

## Work a Plan

A dynamic plan has no set length. Service Assistant adds steps based on the amount and complexity of the issue and record details. As the record updates, Service Assistant updates the step the rep is working on.

**Step Generation**

Service Assistant shows one step at a time. Each step describes what to do and, when an action is available, surfaces it so the rep can complete the step. Service Assistant bases steps on the record data and monitors the record in real time, so the steps stay relevant to the current data. How it monitors the record and creates steps differs by object.

When new information changes the current step or action, Service Assistant regenerates the current step. It can also move the plan forward by creating the next step without the rep completing the previous one.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e709">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e712">Monitoring and Step Creation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e709 ">Case</td>

            <td data-label="Monitoring and Step Creation" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e712 ">Service Assistant monitors the case emails and the case fields, comments, and feed
              that you enabled for grounding in Service AI Grounding. When new information arrives,
              Service Assistant regenerates the step the rep is working on so it reflects the updated
              data. The updated step shows automatically, with no status indicator. Which updates trigger
              a regeneration depends on your Update Plan Context settings. See <a href="https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&amp;release=264.0.0&amp;type=5">Record Updates and Plan
                Progression</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e709 ">Messaging and voice</td>

            <td data-label="Monitoring and Step Creation" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e712 ">
              <p>Service Assistant monitors the entire transcript. Each new chat message or call
                transcript segment triggers Service Assistant to process the new information. Depending on
                what information the message provides, Service Assistant either: </p>
              <ul>
                <li><strong>Updates the current step</strong>: The message adds information that changes what the rep
                  needs to do. For example, the customer says they want a refund instead of an exchange, so
                  the step changes to match.</li>

                <li><strong>Keeps the current step</strong>: The message doesn’t add anything the step depends on,
                  such as a greeting or small talk. The step doesn’t change.</li>

                <li><strong>Moves to the next step</strong>: The message shows that the current step is done, or it
                  gives Service Assistant the information the step asked for. For example, after a step asks
                  for the order number, the customer says "I found the order number: 58473." Service
                  Assistant has what it needs, so it shows the next step.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

**Status Indicators**

A status indicator confirms that Service Assistant is working during a service plan, so reps know it’s active instead of wondering whether it stalled. The status indicator behaves differently depending on the record type.

![The Service Assistant component showing the “Service Assistant is working on it…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_status_indicator_case_dp.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e789">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63553e792">Status Indicator Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e789 ">Case</td>

            <td data-label="Status Indicator Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e792 ">
              <p>Service reps see “Service Assistant is working on it…” when:</p>
              <ul>
                <li>A rep opens a case record page and the case meets your eligibility criteria.</li>

                <li>A rep clicks <strong class="uicontrol">Start Plan</strong>.</li>

                <li>A rep completes a step and Service Assistant generates the next step.</li>

                <li>A rep confirms an action.</li>

                <li>A rep enters a request in the agent chat and waits for a response, such as a request to
                  look up knowledge or run an action.</li>

              </ul>
              <p>The indicator doesn’t show, or its presence is limited, in these scenarios. See <a href="https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&amp;release=264.0.0&amp;type=5" title="Review when the Service Assistant component shows status indicators that let service reps know Service Assistant is active.">Status Indicator Behavior for Dynamic Plans</a> for demos of each scenario.</p>
              <ul>
                <li>Service Assistant regenerates the current step because of new case information, such as
                  a new email, a grounding field update, or a new or edited comment. The new step shows
                  automatically, with no indicator that it’s generating.</li>

                <li>The eligibility check fails. Reps see an error message instead of the indicator. If
                  the record is later updated to become eligible, Service Assistant removes the error
                  message and shows “Service Assistant is working on it…”.</li>

                <li>A capability card, such as the Case Catch-Up &amp; Insights card, appears in the
                  component before the plan summary shows. The indicator disappears as soon as the card
                  appears.</li>

                <li>A rep enters a request in the agent chat while the plan summary is generating. The
                  indicator disappears after Service Assistant answers the request, even if the summary is
                  still generating.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e789 ">Messaging and voice</td>

            <td data-label="Status Indicator Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d63553e792 ">
              <p>Service reps see “Service Assistant is listening…” when they accept a messaging
                session or voice call and the record page opens. The indicator lets reps know that Service
                Assistant is monitoring the chat messages or call transcript to detect the issue and
                initiate the plan.</p>
              <p>After Service Assistant identifies the issue, reps see “Service Assistant is working on
                it…” while it generates the plan summary or the first step. For messaging, the indicator
                shows while the plan summary generates, or while the first step generates if you skip the
                plan summary. For voice, there’s no plan summary, so it shows while the first step
                generates. Reps also see
                “Service Assistant is working on it…” when they complete a step and wait for the
                next step, confirm an action, or send a message in the agent chat and wait
                for a response.</p>
              <div style="text-align:left;"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_plan_progression.png" alt="The service rep enters &quot;Completed&quot; in the agent chat to finish a step, and the status indicator shows while Service Assistant generates the next step."></div>
              <p>The indicators don’t show, or their presence is limited, in these scenarios. See
                <a href="https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&amp;release=264.0.0&amp;type=5" title="Review when the Service Assistant component shows status indicators that let service reps know Service Assistant is active.">Status Indicator Behavior for Dynamic Plans</a> for details.
              </p>
              <ul>
                <li>The record doesn’t meet your eligibility criteria. Reps see an error message, and
                  “Service Assistant is listening…” keeps showing even after the customer states an issue.
                  The plan doesn’t start.</li>

                <li>A capability card, such as Service Replies, appears before Service Assistant
                  identifies the issue. “Service Assistant is listening…” disappears as soon as the card
                  appears and doesn’t show again until the issue is identified.</li>

                <li>The conversation context changes. The next step appears with no status indicator.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

**Action-Based Steps**

Agent actions help service reps complete a step without leaving the plan, such as by drafting an email or updating a record. Service Assistant surfaces an action when it matches the action to a plan step.

- Depending on how the action is configured, the rep confirms the action before it runs, or the action runs automatically.
- After the action runs, Service Assistant moves on to the next step and shows the “Service Assistant is working on it…” status indicator while the next step generates.
- Reps can also ask Service Assistant to run an action in the agent chat, such as “Draft an email to the customer.”
- Each action that Service Assistant surfaces and the rep completes is saved to the feed and the plan history.
- All actions run under the ServicePlanner User’s permissions. If the action fails or returns no data, check the action configuration and permissions.

**Non-Action-Based Steps and Plan Progression**

If an action doesn’t automate a step, Service Assistant describes the task and includes a statement such as "Let me know when this is complete." The plan doesn’t advance on its own. To move forward, the rep tells Service Assistant in the agent chat that the step is complete, such as Completed, Step complete, Confirmed, or Go to the next step. Service Assistant then generates the next step.

![The service rep enters "Completed" in the agent chat to finish a step, and the status indicator shows while Service Assistant generates the next step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_plan_progression.png)

**Record Updates and Plan Progression**

Service Assistant updates the plan on its own as new information arrives. Service reps can’t ask Service Assistant in the agent chat to regenerate a step or restart a plan.

Service Assistant regenerates each step on its own using the latest record context. What triggers an update depends on the record type.

- **Case**:
    
    A new case email always updates the current step in real time. If Update Plan Context When Case Fields Change, Update Plan Context When Case Comments Change, or both are turned on, case field updates and case comment updates also update the current step in real time. Case Feed updates are tracked but don’t update the current step. Service Assistant incorporates them when the current step is completed and the next step is generated.
    
    Keep in mind that there’s no status indicator showing that Service Assistant captured the new data and is processing it to create a new step. Service Assistant remains static and the new step shows automatically with no indicator that it’s generating. See [Status Indicator Behavior for Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&type=5&language=en_US).
- **Messaging and voice**: Service Assistant monitors the transcript and creates a new step as each new message or transcript segment comes in, so it can respond quickly to the customer. Because messaging sessions and voice calls are fluid, Service Assistant responds to the latest chat message or transcript segment. So if a service rep is still resolving a previous step or hasn’t completed an action, Service Assistant moves the plan forward automatically. Service Assistant indicates that it is processing the customer’s message with a status indicator showing “Service Assistant is working on it…”.
    
    ![A customer message in a messaging conversation and the status indicator in the Service Assistant component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_step_generation.png)

If a rep wants to confirm that the plan reflects the latest record data, the rep can ask Service Assistant in the agent chat, such as Is there any new information? Service Assistant checks the record and either tells the rep that nothing has changed or creates a new step. This is most useful for case, where some updates, such as case feed updates, don’t change the current step until the rep completes it. Messaging sessions and voice calls are fluid, rapid conversations, and Service Assistant always responds to the latest chat message or transcript segment, so reps don’t need to ask.

**Knowledge-Based Steps**

Service Assistant uses your knowledge articles in two ways: It grounds plan steps in them, and reps can ask knowledge questions directly in the agent chat.

- **In plan steps**: Steps grounded in knowledge articles include numbered citations, such as \[1\], that link to the article in the step’s Sources section. Each step has its own Sources section, and the same article can have a different citation number from one step to the next. Each cited article includes a link that opens in a new window.
- **In the agent chat**: Reps ask a knowledge question, such as "What’s our return policy for damaged items?" Service Assistant searches your knowledge articles and returns the relevant information, with citations to the articles it used. This capability is built in for agents in the new builder. For agents in the legacy builder, admins add the General FAQ subagent, the General CRM subagent, or both. See [Using the Agent Chat and Component Feed](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).

![A dynamic plan with a separate Sources section under each step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_citations.png)

Each question asked and answer returned is saved to the component feed and used as context for future steps. Knowledge lookups return only information from the articles that the ServicePlanner User can access. If knowledge doesn’t show in a plan or in the chat, ask your admin to review the knowledge grounding setup. See [Test Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_test_dp.htm&release=264.0.0&type=5 "To test the accuracy of your Service Assistant setup for dynamic plans, start them on case or messaging records and review the service plan summary, plan steps, and knowledge configuration.").

If a problem with your data library prevents Service Assistant from citing knowledge, reps see one of these error messages. Reps can’t resolve these error messages. They’re caused by a permissions or data library issue.

- Something went wrong while creating a plan. Ask your Salesforce admin to review the data library configuration.
- I couldn’t find any sources to cite. Ask your Salesforce admin to check the data library configuration.
- We couldn’t show any sources. Ask your Salesforce admin for help.

**Non-Grounded Steps**

If your subagents, instructions, and knowledge don’t cover the situation, Service Assistant responds in one of two ways.

- It states that it doesn’t have information from your grounding sources to provide an answer: "I can’t assist you because there’s no information in your company documents related to the provided context. To move on to the next step, tell me to continue."
- It provides an answer based on its own knowledge, not on any of your grounding sources. The response includes language such as "There’s no information in your company documents. Here’s what I suggest, but it might not be correct."

![The service rep asks "Are there travel restrictions for Kenya?" and Service Assistant responds that it can’t help because there’s no information in the company documents.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_non_grounded.png)

## Using the Agent Chat and Component Feed

The agent chat is a chat box at the bottom of the Service Assistant component. Reps use it to talk directly with the agent while they work the record, without leaving the component. In a dynamic plan, Service Assistant drives the workflow by stating what to do next, surfacing knowledge, and suggesting or running actions. The agent chat works alongside that workflow so reps can go deeper on any step or get information on demand.

Reps can use the agent chat to:

- Ask questions about the current step, or ask for clarification on it.
- Ask for a summary of the record activity or the service plan at any point, including when joining a record that already has history.
- Look up account and contact details, and query other CRM data.
- Draft, revise, and send emails.
- Ask knowledge questions and get answers from your knowledge articles.
- Run Agentforce actions, such as a common action or a custom action your admin added.
- Tell Service Assistant that a step is complete, such as by entering Step complete or Confirmed, so the plan advances.
- Redirect the plan to a different subagent, such as Let’s go back to the original issue.

Service Assistant is grounded in the whole session: the steps generated, the actions run, the chat history, and the record itself. What a rep does in the chat, such as asking follow up question, running an action, or gathering knowledge information, becomes context that informs the rest of the plan.

Every chat interaction is saved to the component feeds. The plan summary, steps, actions, and chat messages all appear in the feed in the order they happen. The feed is Service Assistant’s memory for the service plan and record as both evolve. Service Assistant is grounded in every interaction saved to it, so reps get consistent answers and a complete history without repeating themselves. The feed works this way:

- **Shared by all reps**: The conversation and the plan are tied to the record, not to an individual rep. When several reps work the same record, they all see the same chat thread, plan summary, and plan steps. Messages sent, actions run, and responses generated are visible to every rep working the record in real time.
- **Useful when joining a record**: Because Service Assistant monitors the record and is grounded in the feed, a rep who joins a record that already has history can ask for a summary to get up to speed.
- **Feeds the next step**: What a rep does in the chat, such as running an action or gathering record details, becomes the context that the next generated step adapts to.
- **Ordered as generated**: Steps and capabilities, such as service replies, appear in the feed in the order they’re generated. This applies to all plan types. Voice has no plan summary, but its steps and capabilities follow the same order.
- **Can’t be pinned**: Reps can’t pin a step, a capability card, or the plan summary to the top of the feed. The plan summary doesn’t stay in view as the rep works. It keeps its position in the feed, so as new items are added, reps scroll up to find it.
- **Persists after the plan ends**: The feed history is saved and stays visible after the plan ends and the chat box is deactivated, so reps can review the full record of plan steps, actions, and chat interactions. See [End a Plan](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5) for what happens to the chat box.

The chat is available as soon as a rep opens the record, before the plan starts. This applies to case, messaging, and voice. If a rep chats before the plan summary or first step appears, the component feed starts with that conversation. The plan summary (case and messaging) or the first step (voice) then shows in the feed after the chat, in the order things happen. The summary doesn’t show at the top of the feed or replace the chat history.

Any chat that a rep enters before the plan starts becomes a grounding source for the plan, because it’s saved to the feed. For example, if a rep asks how to get started resolving the record and Service Assistant states what to do, that interaction is saved to Service Assistant’s memory. When the plan starts, it picks up from any steps the rep completed before then. To have Service Assistant skip those steps, the rep confirms in the chat that they already completed them. Otherwise, the first step in the plan can repeat work the rep already did.

Your admin setup affects the agent chat in these ways:

- Agent chat is turned on by default when your admin turns on dynamic plans for case, Messaging Session, or Voice Call on the Service Assistant Setup page.
- By default, the chat answers questions grounded in the current plan and record. In the new builder, reps can also look up account and contact details, query CRM data, draft emails, and answer knowledge questions without any added subagents. For agents in the legacy builder, your admin adds the General CRM subagent, the General FAQ subagent, or both. General FAQ supports only knowledge lookup. General CRM includes knowledge lookup and the broader CRM capabilities. Without a standard subagent, reps using a legacy agent can interact with the agent only within the scope of the current plan and record.
- Agent chat requires the Adaptive Experience Add-On license. It requires no permissions beyond the standard Service Assistant permissions.

The agent chat has these limitations:

- The agent chat isn’t grounded in other Service Assistant capabilities. It doesn’t have context from Case Catch-Up & Insights or Service Replies, so reps can’t ask about the content of an insights card or a service reply.
- Agent chat responses and dynamic plans aren’t translated. Only English is supported.

For setup details, see [Agent Chat for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_chat.htm&type=5&language=en_US).

## Capabilities

The Service Assistant component can also show optional capabilities alongside a dynamic plan that provide additional resolution and contextual assistance for service reps. You set up and turn on each capability independently, and each one shows as its own card. See [Service Assistant Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_capability.htm&release=264.0.0&type=5 "Extend Service Assistant with optional capabilities that give service reps more resolution assistance in the component in addition to a service plan.").

  
| Capability | Available For | What Reps See |
| --- | --- | --- |
| Case Catch-Up & Insights | Case | A collapsible card above the service plan with a customer engagement summary, an account summary, customer sentiment, and a case health score. |
| Service Replies | Messaging | Suggested reply cards during active messaging sessions. Reps can post or edit a reply before sending it to the customer. |

These behaviors apply to all capabilities and all objects.

- Each capability shows as a card in the component feed among the service plan steps and is saved as part of the feed history. The card stays visible after the plan ends and the record is closed.
- A capability card can show before the plan summary or the first step.
- Capability cards show in the feed in the order they’re generated. They aren’t pinned to the top of the component, and reps can’t pin them. See [Using the Agent Chat and Component Feed](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).
- Capabilities operate independently of the plan. Service Assistant doesn’t reference them when it creates plan steps. The one exception is a reply that a rep posts from Service Replies. It becomes part of the conversation, so it’s available as context for later plan steps.
- The agent chat isn’t grounded in capabilities either, so reps can’t ask about the content of a card. See [Using the Agent Chat and Component Feed](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&release=264.0.0&type=5).

## End a Plan

The plan ends automatically when the messaging session or voice call ends. Reps don’t close a dynamic plan or ask Service Assistant to stop one.

- **Case**: Closing a case doesn’t end the service plan. Service Assistant and the agent chat stay available until the case is deleted, and if a grounded case field or record is updated, Service Assistant can propose new steps. Reps can use the chat for wrap-up tasks, such as asking for a summary of the record, service plan, and resolution. The details are saved to the component feed.
- **Messaging**: When the messaging session ends, the plan ends, but Service Assistant and the chat box stay available for about 24 hours. Reps can use the chat for wrap-up tasks, such as asking for a summary, drafting a follow-up email, asking knowledge questions, or running actions.
- **Voice**: When the call ends, the plan ends. Service Assistant and the chat box stay available for about 24 hours so reps can complete wrap-up tasks.

For all record types, the component feed history persists and stays visible after the record is done and the chat box is deactivated, so reps can review the plan steps, actions, and chat interactions.

## Translation

Service Assistant supports only English for dynamic plans. Plan summaries, steps, and agent chat responses aren’t translated.

However, apart from the service plan itself, the Service Assistant component contains several content elements that are translated into the service rep’s preferred language. For dynamic plans, this results in a mixed-language experience when a service rep’s preferred language isn’t English. See [Service Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_translation_ov.htm&type=5&language=en_US).

![A dynamic plan with a mixed-language experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_translation_dp_mixed.png)

- **[Status Indicator Behavior for Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5)**  
    Review when the Service Assistant component shows status indicators that let service reps know Service Assistant is active.