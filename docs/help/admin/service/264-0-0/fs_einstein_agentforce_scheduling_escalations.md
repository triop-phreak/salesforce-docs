---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48eb42b281446a0cd86ea4e256795bf227cbaf8d4c79c021f9335188ccc4ceb0
title: Escalations to a Representative for Agentforce Scheduling for Field Service in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_einstein_agentforce_scheduling_escalations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_escalations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca1d6ddce99775f2163970c36476de1a57eef1b9f1ae74b270c26edb9869e71a
description: Review the scenarios that cause conversations to be escalated to a representative. When the agent escalates the conversation, it can take some time for a representative to pick up the escalation. You can modify the escalation scenarios.
products:
  - Field Service
release: "264"
---
# Escalations to a Representative for Agentforce Scheduling for Field Service in the Legacy Agentforce Builder

Review the scenarios that cause conversations to be escalated to a representative. When the agent escalates the conversation, it can take some time for a representative to pick up the escalation. You can modify the escalation scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

- **Ethics:**
    - Only a minor will be present at the time of the planned appointment because an adult must be present at the time of service.
    - The customer states a preference for the mobile worker or the mobile worker’s behavior that is based on race, gender, age, or can be interpreted as discriminative, offensive, or inappropriate.
- **Failure to Complete Request:**
    - The customer states that the provided address isn’t accurate or provides a different address.
    - The customer’s address isn’t valid because the contact doesn’t have a mailing city and a mailing street.
    - No available time slots meet the customer’s request.
    - The customer has asked to add comments to the appointment details. For example, the customer requests that the mobile worker doesn’t ring the bell on arrival.
    - The appointment’s times couldn’t be updated according to the selected time slot.
    - There’s no service appointment ID to use to schedule the appointment.
    - A failure occurred while attempting to retrieve information about an appointment.
    - A failure occurred while attempting to cancel an appointment.
    - Appointment information is missing or formatted incorrectly.
- **Data Protection:**
    - The customer asks for the appointment’s ID.
    - The customer attempts to use specific operating hours or scheduling policy.
    - The customer attempts to expose work types or work type names.
    - The customer asks to change the appointment’s work type, arrival time, or arrival window.
- **Customer Outreach:**
    
    Outreach messages that didn’t receive a response are escalated. First we send a reminder message:
    
    - When rebooking a scheduled appointment, the reminder is sent 2 hours after the initial message.
    - When booking an appointment for Asset Maintenance, the reminder is sent after 80% of the time has passed between the due date and the initial message.
    
    In both cases, after the customer gets the reminder, if they still don’t respond, we wait for an additional 2 hours before escalating the conversation.

#### See Also

- [Route Conversations from a Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&type=5&language=en_US)
- [Configure Autonomous Scheduling for Field Service in the Legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_configure.htm&release=264.0.0&type=5 "You can modify the behavior of Autonomous Scheduling by configuring the agent and its various components. Your agent includes details and is composed of subagents that include actions that call flows. You can configure any of these components. For example, in the agent details you can configure the welcome message, in the subagent you can configure the instructions, and in the flows you can change the scheduling policy, operating hours and more.")