---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5eb10ea346417c54e28589acab8e9c482f96f14196a2d2bd4bc9c092cf26ee11
title: "Subagent: Appointment Management for Field Service in the Legacy Agentforce Builder"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_einstein_agentforce_scheduling_am_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_am_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd80a2e172bf4a32a2cb900332296260d5cab5b6e2dfaea399602cbfa2bcd41c
description: Review the Appointment Management for Field Service subagent’s actions and reference actions.
products:
  - Field Service
release: "264"
---
# Subagent: Appointment Management for Field Service in the Legacy Agentforce Builder

Review the Appointment Management for Field Service subagent’s actions and reference actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

The Appointment Management for Field Service subagent includes these actions and associated reference actions. You can configure any element of the flows. To see an explanation of how these examples are configured, see [Configure Autonomous Scheduling for Field Service in the Legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_configure.htm&release=264.0.0&type=5 "You can modify the behavior of Autonomous Scheduling by configuring the agent and its various components. Your agent includes details and is composed of subagents that include actions that call flows. You can configure any of these components. For example, in the agent details you can configure the welcome message, in the subagent you can configure the instructions, and in the flows you can change the scheduling policy, operating hours and more.").

   
| Agent Action | Reference Action | Description | Examples of what can be configured |
| --- | --- | --- | --- |
| [Cancel Appointment for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_cancel_appointment.htm&type=5&language=en_US) | Field Service: Cancel Service Appointment flow | Cancels a given service appointment. |   |
| [Create Appointment for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_appointment.htm&type=5&language=en_US) | Field Service: Create Service Appointment flow | Creates a work order and a service appointment based on the contact and work type. | You can change where the address is taken from. Instead of taking the address from the contact, which is the default, you can take it from the account. |
| [Get Appointment Information for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_appointment_info.htm&type=5&language=en_US) | Field Service: Get Appointment Information flow | Gets information about service appointments. | You can change the appointment identifier. |
| [Get Appointment Time Slots for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_appointment_time_slots.htm&type=5&language=en_US) | Field Service: Get Appointment Time Slots flow | Gets available appointment time slots based on the time zone, operating hours, and scheduling policy. | You can change the operating hours and the scheduling policy. |
| [Get Current Time for Field Service](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fieldservice_get_current_time.htm&type=5&language=en_US) | Field Service: Get Current Time | Gets the current time according to the time zone. The time zone is taken from the operating hours that are associated with the service appointment’s service territory. |   |
| [Get Engagement Topics for Field Service](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fieldservice_get_engagement_topics.htm&type=5&language=en_US) | Get Engagement Topics invocable action | Retrieves a list of pairs from the engagement topics of the object ID (from the TopicId field) and its object name for the current messaging session. |   |
| [Get Work Type for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_work_types.htm&type=5&language=en_US) | Field Service: Get Work Types flow | Receives a contact record and generates a list of work types. | You can configure this flow to include only relevant work types. |
| [Schedule Appointment for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_schedule_appointment.htm&type=5&language=en_US) | Field Service: Schedule Service Appointment flow | Schedules a service appointment using a scheduling policy. | You can change the scheduling policy. |
| [Update Appointment Times for Field Service](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_appointment_times.htm&type=5&language=en_US) | Field Service: Update Appointment Arrival Window flow | Updates a service appointment’s arrival window start and end times. |   |