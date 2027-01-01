---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: affdf9af8291091fab3e5edaff9df33ccd87f24b30f14d0be9cfd3362bf37ab0
title: Know When Service Assistant Is Active for Messaging and Voice Dynamic Plans with Status Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_status_dp_vc_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_status_dp_vc_msg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e632ee363dcfec7c81d74a58e3c177c4a3eade04cd79d26d710aa89e9b720a2b
description: When service reps accept a messaging session or voice call and open the record page, Service Assistant now shows “Service Assistant is listening…” in the component to let service reps know that it’s active and processing the record details. After Service Assistant identifies the customer’s issue, it then shows “Service Assistant is working on it…” to let them know that it’s generating a service plan. Previously, service reps saw a static component with no status indicator while Service Assistant processed the initial chat messages and call transcript. After Service Assistant identified the issue, the service plan appeared automatically, with no status indicator to show that Service Assistant was generating it.
products:
  - Cross Cloud
release: "264"
---
# Know When Service Assistant Is Active for Messaging and Voice Dynamic Plans with Status Indicators

When service reps accept a messaging session or voice call and open the record page, Service Assistant now shows “Service Assistant is listening…” in the component to let service reps know that it’s active and processing the record details. After Service Assistant identifies the customer’s issue, it then shows “Service Assistant is working on it…” to let them know that it’s generating a service plan. Previously, service reps saw a static component with no status indicator while Service Assistant processed the initial chat messages and call transcript. After Service Assistant identified the issue, the service plan appeared automatically, with no status indicator to show that Service Assistant was generating it.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce for Service and Agentforce 1 editions. The Service Planner Add-on and Adaptive Experience Add-on licenses are required.

**Feature Support:** This change applies to Service Assistant for Messaging and Voice with dynamic plans.

**When:** This feature is available starting November 10, 2026.

**Who:** To see the status indicators for messaging and voice dynamic plans, service reps need the Service Planner User permission set.

**Why:** The status indicators show service reps that Service Assistant is active, so they don’t wonder whether there’s an issue when viewing a blank component. Service reps see the status indicators in several instances.

“Service Assistant is listening…” shows when service reps first open a messaging session or voice call that meets your eligibility criteria. This means that Service Assistant is listening to the chat or call transcript for enough context to initiate the service plan.

“Service Assistant is working on it…” shows when:

- Service Assistant identifies the customer’s issue and then generates the service plan summary.
- Service Assistant automatically generates the first step of the plan, when **Start Plans Automatically** is turned on.
- Service reps click **Start Plan** for a messaging service plan, when **Start Plans Automatically** isn’t turned on.
- Service reps complete a step and wait for Service Assistant to generate the next step.
- Service reps confirm an action, or an action executes automatically.
- Service reps send a message in the chat and wait for a response, such as a request to look up knowledge or run an action.

There are several scenarios where the status indicators don’t appear or their presence is limited.

- The “Service Assistant is listening…” indicator disappears as soon as a capability card, such as the service plan summary or Service Replies, shows in the component. After the card loads, no status indicator is shown to let service reps know that Service Assistant is still listening to the messages. The component remains static until Service Assistant identifies the customer’s issue. Then service reps see “Service Assistant is working on it…” while the service plan generates.
- The “Service Assistant is listening…” indicator disappears if a service rep enters an utterance in the chat, like asking for customer information or looking up knowledge. Once a service rep enters an utterance, the “Service Assistant is working on it…” status indicator shows.
- The “Service Assistant is listening…” indicator persists indefinitely when the messaging session or voice call doesn’t meet your eligibility criteria. When the eligibility criteria aren’t met, service reps see an error message in the component, and the plan doesn’t start. The “Service Assistant is listening…” indicator continues to show even when the customer states a clear issue in the chat or call.
- The “Service Assistant is working on it…” indicator doesn’t appear when the context changes. For example, a customer states in one message that their issue is a refund, and later asks to change their shipping address. The component stays static, and the next plan step that addresses the new concern appears with no status indicator that Service Assistant is generating the new step.

**How:** The status indicators are on by default when you turn on Service Assistant for Messaging or Service Assistant for Voice from the respective object tab of the Service Assistant Setup page.

Here’s an example of the “Service Assistant is listening…” status indicator for a messaging session that shows when the session starts and Service Assistant is active and processing chat messages. The same behavior applies to Service Assistant for Voice.

![Service Assistant component showing the “Service Assistant is listening…” status indicator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_status_indicator_msg_vc_dp_listening.png)

Here’s an example of the “Service Assistant is working on it…” status indicator for a messaging session that shows when Service Assistant detects the customer’s issue and starts generating the service plan. The same behavior applies to Service Assistant for Voice.

![Service Assistant component showing the “Service Assistant is working on it…” status indicator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_status_indicator_msg_vc_dp_working.png)

#### See Also

- [_Salesforce Help:_ Work with Dynamic Plans in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&language=en_US)
- [_Salesforce Help:_ Status Indicator Behavior for Messaging and Voice](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&language=en_US)