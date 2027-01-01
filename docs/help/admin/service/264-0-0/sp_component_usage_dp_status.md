---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a80ef3ddc4e9e5a53b90e983c6bbbf26dfb2fa00670cc6e85062322fdc04cae5
title: Status Indicator Behavior for Dynamic Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_component_usage_dp_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac3fa78c3fb7c4ce67fe3dcebd214b17e6e8bb5014d29a4081c22066ea3cd763
description: Review when the Service Assistant component shows status indicators that let service reps know Service Assistant is active.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Status Indicator Behavior for Dynamic Plans

Review when the Service Assistant component shows status indicators that let service reps know Service Assistant is active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a name="sp_component_usage_dp_status__image_dp_context_check"></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_component_usage_dp_status__image_dp_context_check" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice with dynamic plans</td></tr></tbody></table>

- [Case Status Indicators](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5)
- [Case Status Indicator Limitations](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5)
- [Messaging and Voice Status Indicators](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5)
- [Messaging and Voice Status Indicator Limitations](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&release=264.0.0&type=5)

## Case Status Indicators

The status indicator “Service Assistant is working on it…” lets service reps know that Service Assistant is active, processing the record details, and generating the service plan. The status indicator shows automatically when a rep opens a case record that meets your eligibility criteria to indicate that Service Assistant is generating the plan summary. The status indicator is on by default when you turn on Service Assistant for Case from the Service Assistant Setup page.

![The Service Assistant component showing the “Service Assistant is working on it…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_status_indicator_case_dp.png)

Reps also see “Service Assistant is working on it…” when they:

- Click **Start Plan**.
- Complete a step and Service Assistant generates the next step.
- Confirm an action.
- Enter a request in the agent chat and wait for a response, such as a request to look up knowledge or run an action.

## Case Status Indicator Limitations

In some scenarios, the status indicator for case doesn’t show, or its presence is limited. Share this information with your reps so they know what to expect. Each scenario includes a demo that shows what reps see when they work a dynamic plan for a case.

**Scenario: Ineligible Record**

When a rep opens a record that doesn’t meet your eligibility criteria, the rep sees an ineligibility error message instead of the status indicator. If the record is later updated to become eligible, Service Assistant removes the error message and shows “Service Assistant is working on it…”. [Ineligible record demo video](https://salesforce.vidyard.com/watch/Wqwt8C1Q54ZkvBYX4pTBTf).

**Scenario: A Capability Card Appears Before the Plan Summary**

When a capability card, such as Case Catch-Up & Insights, appears before the plan summary shows, the indicator disappears as soon as the card appears. The plan summary continues to generate, but no indicator shows while it does. [Capability card demo video](https://salesforce.vidyard.com/watch/1bnKyR1ExzVSdVFj6UGeyv).

**Scenario: Service Assistant Regenerates the Current Step**

When new case information arrives, Service Assistant regenerates the current step. The updated step shows automatically, with no indicator that Service Assistant is processing the new information and creating a new plan step. New case information includes a new email, a grounding field update, or a new or edited comment. Which updates regenerate the step depends on your Update Plan Context settings. [Case data update demo video](https://salesforce.vidyard.com/watch/Y4Euv1id5pYiMJVBHPsHRn).

## Messaging and Voice Status Indicators

In Service Assistant for Messaging and Voice, the status indicators let service reps know that Service Assistant is active and processing the chat messages and call transcript. The status indicators are on by default when you turn on Service Assistant for Messaging or Service Assistant for Voice from the respective object tab of the Service Assistant Setup page.

“Service Assistant is listening…” shows when a rep accepts a messaging session or voice call and the record page opens. The indicator lets service reps know that Service Assistant is monitoring the chat messages or call transcript to detect the issue and initiate the plan.

![The Service Assistant component showing the “Service Assistant is listening…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_status_indicator_msg_vc_dp_listening.png)

After Service Assistant identifies the issue, service reps see “Service Assistant is working on it…” while the service plan generates.

![The Service Assistant component showing the “Service Assistant is working on it…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_status_indicator_msg_vc_dp_working.png)

In Service Assistant for Messaging and Voice, reps also see “Service Assistant is working on it…” when:

- They click **Start Plan** for a messaging plan. The button shows only when you select the Standard plan speed.
- They complete a step and Service Assistant generates the next step.
- They confirm an action, or an action runs automatically.
- They send a message in the agent chat and wait for a response, such as a request to look up knowledge or run an action.
- Service Assistant detects new information in the chat or call and then automatically starts to generate a new step.

## Messaging and Voice Status Indicator Limitations

In some scenarios, the status indicators for messaging and voice don’t show, or their presence is limited. Share this information with your reps so they know what to expect.

**Scenario: Ineligible Record**

When a rep accepts a messaging session or voice call that doesn’t meet your eligibility criteria, the rep sees an error message in the component, such as “To create service plans, try a different messaging session or ask your Salesforce admin to update the eligibility criteria.” For voice, the message says “voice call” instead of “messaging session.”

For messaging sessions and voice calls, the “Service Assistant is listening…” status indicator also shows alongside the eligibility criteria error message in the component. This behavior tells service reps that Service Assistant is still active and listening to the chat messages and call transcript even when the eligibility criteria isn’t met. Keep in mind that the eligibility failure message is also used when the flow has a general processing error or times out.

![The Service Assistant component showing the “Service Assistant is listening…” status indicator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_ec_msg_vc.png)

If the record is later updated to meet your eligibility criteria, Service Assistant removes the error message. Service reps then see “Service Assistant is listening…” until Service Assistant identifies the issue and then generates the first step of the plan.

**Scenario: A Capability Card Appears Before Issue Detection**

When a capability card, such as Service Replies, appears in the component, the “Service Assistant is listening…” indicator disappears as soon as the card appears. If the chat messages or call transcript don’t state a clear issue after the capability card generates, “Service Assistant is listening…” doesn’t show again. The component remains static with no status indicator until Service Assistant identifies the issue. When Service Assistant does identify the issue, service reps see “Service Assistant is working on it…” to indicate that Service Assistant is generating the first step of the plan.

**Scenario: A Rep Enters a Message in the Agent Chat**

When a rep enters an utterance in the agent chat while “Service Assistant is listening…” shows, such as asking for customer information or looking up knowledge, the listening indicator switches to “Service Assistant is working on it…” while Service Assistant processes the service rep’s request.

After Service Assistant completes the request, one of two scenarios occurs.

- If the chat or call transcript states an issue, service reps see “Service Assistant is working on it…” while the service plan generates.
- If Service Assistant hasn’t detected an issue, the component remains static with no status indicator until Service Assistant identifies the issue. Then service reps see “Service Assistant is working on it…”.

**Scenario: The Context Changes**

When the conversation context changes, no status indicator shows. For example, a customer states in one message that their issue is a refund, and later asks to change their shipping address. The component stays static, and the next plan step that addresses the new concern appears with no status indicator that Service Assistant is generating the new step.

#### See Also

- [_Salesforce Help_: Work with Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&language=en_US)