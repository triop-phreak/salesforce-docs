---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 501ffdc703199419ebd22e7e8b773bfd598557c6434667fba49b6217dc913652
title: Working with Guidance Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_component_usage_gp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5806db5937266948deaa39f6775d093acceb7ac3902002aa07d9dc09513449
description: Service reps use the Service Assistant component on the case record page to read a case summary, draft a guidance service plan, complete its steps, and redraft or close the plan.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Working with Guidance Plans

Service reps use the Service Assistant component on the case record page to read a case summary, draft a guidance service plan, complete its steps, and redraft or close the plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- [Component Overview](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&release=264.0.0&type=5)
- [Summary State](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&release=264.0.0&type=5)
- [Plan State](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&release=264.0.0&type=5)
- [Redraft Plan State](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&release=264.0.0&type=5)
- [Error Messages](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&release=264.0.0&type=5)
- [Considerations for Working with Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&release=264.0.0&type=5 "In addition to the general functionality of the component, here are a few considerations to keep in mind.")

## **Component Overview**

When the Service Assistant component is added to the case record page, service reps use the component to draft service plans and execute the plan steps. Check out this video to learn how service reps use the component to resolve cases. For additional details, review this topic. To open the video in full-screen, go to [the video page](https://salesforce.vidyard.com/watch/uz5DRUqt8EAHHFCuiRSn1e).

The Service Assistant component is available to service reps if they have the Service Planner User permission set. The component is hidden from service reps without the permission set.

Also, to use the component, the case must meet your ‌‌[Service Plan Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&release=264.0.0&type=5 "Eligibility criteria determine which cases, messaging sessions, and voice calls get a service plan. Set the criteria in an autolaunched flow, and learn what service reps see when a record is or isn't eligible."), which control when Service Assistant creates a service plan. If the case doesn’t meet the criteria and the service rep has the permission set, the component shows a message that the case isn’t eligible for a service plan.

Service reps work with the component in three operational states: Summary State (1), Plan State (2), and Redraft Plan State (3).

![Three Service Assistant states for a Travel Documentation case. (1) Summary state: a case summary, a list of summary steps, and the Draft Plan button. (2) Plan state: a drafted plan with checkbox steps grouped under Gather Information, Work The Case, and Wrap Up, plus Sync Plan and Close Plan buttons. (3) Redraft plan state: the Redraft Plan button with the tooltip “The case has new information. Draft a new plan that reflects the changes.”](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_states.png)

## **Summary State**

In the summary state, service reps receive an overview of the case so they don’t have to read through the case feed. Here’s an example of the summary state and a few details about what occurs in this state.

![Service Assistant in the summary state for a Travel Documentation case: “Service Plan Available: Travel Documentation,” a case summary, seven summary steps, the date and time the summary was drafted, feedback thumbs-up and thumbs-down buttons, and the Draft Plan button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_component_summary_state.png)

Case Summary

- When the case record page is opened and the case meets the eligibility criteria, the component summarizes the case and provides a high-level overview of what they can do to resolve the case, known as summary steps.
- The component shows the date and time for the creation of the summary and summary steps.
- Service reps can rate the accuracy and helpfulness of the summary by using the Feedback component.
- If a service plan summary isn’t provided or you see a message that a summary can’t be provided, make any edits to the Subject or Description field. Then, click the Sync button or refresh the case record page. For example, add extra periods to the description.

![Case Details form with the Subject field “Help with Travel Documentation” and an edited Description field highlighted, above the Cancel and Save buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_summary_fields.png)

Drafting a Service Plan

- Service reps click **Draft Plan** to create a service plan.
- The component enters the drafting state where the Draft Plan button is disabled.
- If the Service Assistant agent is deactivated in the summary state, an error message appears, and the Draft Plan button becomes disabled.

Draft Plan Availability

Service Assistant uses the Subject and Description fields to match the case to a subagent and decide whether the case needs a plan. The Draft Plan button isn’t available in these situations.

- The case is closed.
- The issue is already resolved, so no plan is needed. Service Assistant determines this from the Subject, the Description, or any of the case fields and objects that ground Service Assistant. Examples include text saying the issue is resolved and a pasted “No action required” notice. Service reps see the message “Looks like the issue is resolved, so there’s no need for a service plan.” To show the button, update the Subject and Description to state a clear issue, and then refresh the page.
- The Subject and Description don’t include enough information to draft a service plan. An error message such as “There’s not enough information to draft a service plan summary” appears. To fix the error, state the issue clearly in both fields, and then refresh the page.
- No relevant subagent exists for the issue. Ask your Salesforce admin to create one subagent for each type of issue, with instructions for resolving it. For example, a case about a disputed credit card charge needs a subagent such as Credit Card Dispute Resolution. A general-purpose subagent such as Issue Resolution Assistance isn’t enough.
- A subagent is assigned to the case, but its instructions lack relevant information for the stated issue. Ask your Salesforce admin to add instructions for resolving the issue to the subagent.

The Redraft Plan button appears only after a service rep drafts a plan. It doesn’t appear in the summary state.

Subagent Assignment

- The component shows **Service Plan Available** followed by the name of the subagent assigned to the case. Service Assistant builds the plan from the instructions in that subagent and from knowledge articles if a data library is attached to the agent.
- Service Assistant is an issue-specific agent that needs a subagent for each type of issue you want it to help service reps resolve. If you create only a general-purpose subagent, such as “Issue Resolution Assistance,” Service Assistant can’t generate an accurate service plan. Service reps see the plan summary with the Draft Plan button disabled, one of these error messages, or both.
    - “We couldn’t draft a service plan summary, but we’ll keep trying. If the issue continues, contact your Salesforce admin.”
    - “There’s not enough information to draft a service plan summary. Add more details, then check back here.”
    - “We couldn’t draft a service plan because no relevant topics exist. Ask your Salesforce admin to create one, or add more context to the item.”
- For example, a case describes a disputed credit card charge, but the only subagent you have is Issue Resolution Assistance. The service plan summary either fails to generate, or Service Assistant assigns the general-purpose subagent, shows **Service Plan Available: Issue Resolution Assistance**, and disables the Draft Plan button. Although the Subject and Description clearly state a credit card dispute, the subagent doesn’t have enough context to draft an issue-specific service plan, even if you use knowledge grounding. To fix the problem, create a subagent for the issue, such as Credit Card Dispute Resolution, with instructions for resolving it.

## **Plan State**

In the plan state, service reps draft a service plan and execute the steps. Here’s an example of the plan state and a few details about what happens in this state.

![Service Assistant in the plan state: a plan summary, the date and time the plan was drafted, feedback buttons, checkbox steps grouped under Gather Information, Work The Case, Resolve The Case, and Wrap Up, and the Sync Plan and Close Plan buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_component_draft_state.png)

Drafting a Service Plan

- After service reps click **Draft Plan**, the component shows an active service plan with step-by-step guidance for resolving the case. The case summary steps from the summary state aren’t included. If a service plan takes longer than 2 minutes to generate, refresh the page.
- The plan is organized into sections that provide a logical sequence of steps: Gather Information, Work the Case, Resolve the Case, and Wrap Up.
- Service reps execute the steps and mark them as complete. The plan’s progress is automatically saved when steps are marked as complete. A service plan doesn’t require any steps to be completed or marked as complete.
- Several service reps can collaborate on a case with a service plan. We recommend that each service rep click the **Sync Plan** button regularly to make sure they have the latest plan progress when steps are marked complete.

Closing a Service Plan

- If a service rep completes a plan, they click **Close Plan**. The plan enters a read-only state. Closing a plan doesn’t close the case. Conversely, closing the case doesn’t close the plan.
- If multiple service reps are working on the same plan and one rep closes the plan, the other reps see the component as read-only when they sync the plan or change the plan.
- Service reps can rate the accuracy and helpfulness of the plan using the Feedback component.

Error States

- If the Service Assistant agent is deactivated in Setup, the drafted service plan shows an error message to indicate the deactivation. However, the service representative can still execute the service plan.
- If the case is closed while a service plan is in progress, the service reps see a notification that the case is closed. The service plan remains in an active state in the case.

## **Redraft Plan State**

In the redraft state, service reps click the **Redraft Plan** button to receive a new service plan with the latest case information. Here’s an example of a redraft plan state and a few details about what occurs in this state.

![Service Assistant in the redraft plan state: the Redraft Plan button beside the feedback buttons, with the tooltip “The case has new information. Draft a new plan that reflects the changes.” above the Gather Information steps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_component_redraft_state.png)

Redrafting a Service Plan

- When a case has new information and no steps in the original plan are marked as complete, the Redraft Plan button shows under the plan summary. Redrafting a plan is optional.
- New case information includes any changes or additions to the Case fields used to ground Service Assistant or changes to the topic assigned to the case. Topic changes include:
    - Updates to the label, scope, and descriptions
    - Addition of new instructions
    - Deletion or updates of existing instructions
    - Addition of new actions and deletion of existing actions. Updates to existing actions aren’t considered context changes.
- Any changes made to a quick action name or instruction after service plans are generated aren’t considered new case information. The Redraft Plan button won’t display in the component.
- When a service rep clicks the **Redraft Plan** button, the component enters a read-only state to indicate that the creation of a plan is in progress.
- When a redrafted plan is presented, the previous plan isn’t accessible.
- When multiple service reps are working on a case with a service plan and the case has new information, both reps see the Redraft Plan button. This scenario occurs only when no steps are marked as completed in the plan.
- When a service rep closes a plan in the redraft state, the plan and the Redraft Plan button are deactivated.

Redrafting Ineligibility

- If any steps in the original plan are marked as complete and there’s new information in the case, the Redraft Plan button doesn’t show. However, if you deselected the completed steps, the button shows.
- If the case is closed when the plan is redrafting, the service rep receives an empty plan. However, the service plan and Redraft Plan button remain active.

Error States

- If the Service Assistant agent is deactivated in the Redraft State, an error message shows and the Redraft Plan button isn’t shown.
- If the case status changes to closed, service reps receive a notification that the case is closed. The service plan remains in an active state.

## **Error Messages**

If Service Assistant can’t draft a service plan or plan summary, service reps can see one of these messages.

- “We couldn’t draft a service plan summary, but we’ll keep trying. If the issue continues, contact your Salesforce admin.”
- “We couldn’t draft a service plan summary. Contact your Salesforce admin for help.”
- “There’s not enough information to draft a service plan summary. Add more details, then check back here.”
- “I don’t have enough information to help with your request. Add more details and try again.”
- “We couldn’t draft a service plan because no relevant topics exist. Ask your Salesforce admin to create one, or add more context to the item.”
- “We couldn’t draft a service plan because we couldn’t find any related topics. Ask your Salesforce admin to create a relevant topic, or try again.”
- “Looks like the issue is resolved, so there’s no need for a service plan.”

The error messages usually mean one of these.

- A general processing error occurred.
- The Subject and Description don’t include enough details about the issue.
- The case or your grounding sources contain information that indicates the issue is resolved.
- No subagent matches the issue, or the only subagent that applies is general-purpose.

To troubleshoot, try these steps.

- Refresh the case record page, or make a small edit to the Subject or Description and click Sync.
- Make sure that the Subject and Description clearly state the issue.
- Make sure that you have a subagent created for the issue. Create one subagent for each type of issue, with instructions for resolving it.
- Remove information in the Subject, Description, case comments, case feed, or case emails that indicates the issue is resolved, and then refresh the page.
- Make sure that the ServicePlanner User has access to the case comments, case emails, case feed, and any grounding sources that you use.
- For troubleshooting steps for each message, see [Troubleshoot Service Assistant Error Messages](https://help.salesforce.com/s/articleView?id=service.sp_troubleshooting_and_error_messages.htm&release=264.0.0&type=5 "Review the troubleshooting steps for error messages in Service Assistant for Case, Messaging, and Voice.").

## Considerations for Working with Service Assistant

In addition to the general functionality of the component, here are a few considerations to keep in mind.

- Service Assistant can’t generate service plans for cases that have no topic assigned, little to no case information, and cases that are outside the scope of the set Service AI Grounding configuration.
- For steps that are created from Knowledge articles, citations for the source knowledge article aren't included.
- For steps that are created from Knowledge articles, the information is summarized. The exact words from the article aren’t repeated.
- Service Assistant can suggest steps that aren't based on your grounding sources (topics, knowledge, and Service AI grounding). Suggested steps are indicated in the service plan with \*. Here are examples.
    - \* Review transactions for fraud.
    - \* Verify there are sufficient account funds.
- If you’ve enabled the support setting Show Closed Statuses in Case Status Field, the setting operates in a different ways within the component based on these scenarios.

 
| Scenario | Service Assistant Component Functionality |
| --- | --- |
| Cases are present before you’ve set up your eligibility criteria, and the case is marked Closed. | The component shows the default message for a closed case in the component. If you attempt to generate a service plan, the component returns an error message, and the **Sync** and **Draft Plan** buttons are read-only. |
| New cases match your eligibility criteria, and the case is closed before a case summary is generated. | The component returns an error message, and the **Sync** and **Draft Plan** buttons are read-only. |
| A case is closed after a case summary is generated, but a plan isn’t yet generated. | The component remains in the summary state with the **Draft Plan button** read-only. |

#### See Also

- [_Salesforce Help_: Create Service Plan Email Updates](https://help.salesforce.com/s/articleView?id=service.sp_email_create.htm&language=en_US)