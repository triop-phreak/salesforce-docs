---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 012dc71b2349a91a361270ae69bf8da347ca0456f1ef24c61c7cb58a68a70bc3
title: Understanding Interactive Appointment Reminders in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_understand_appointment_reminders_outreach_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_understand_appointment_reminders_outreach_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dbcc349a0cbb370b841ffba005fa4d5f5cf97cbab7bc040239a50715bed9c84
description: Let Agentforce send reminders to your customers about their upcoming appointments to reduce no-shows and save mobile workers time. Customers can then continue the conversation with Agentforce if they need to reschedule or cancel their appointment.
products:
  - Field Service
release: "264"
---
# Understanding Interactive Appointment Reminders in the New Agentforce Builder

Let Agentforce send reminders to your customers about their upcoming appointments to reduce no-shows and save mobile workers time. Customers can then continue the conversation with Agentforce if they need to reschedule or cancel their appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

By default, automated appointment reminders work as described here. However, you can configure the solution to suit your needs.

1. Every day at 7 AM, the **Field Service: Collect Service Appointments for Reminder Messages** flow collects all of the appointments where:
    - Status is Scheduled or Dispatched
    - Has a service territory
    - Has a contact
2. The flow then checks if any of the appointments are scheduled for the following day and if the contact has a mobile phone number.
3. If all of these checks pass, it triggers the Field Service: Notify Customer subflow.
4. The notification flow performs the following checks to see if the appointment:
    - Still exists
    - Has a contact
    - Has a related messaging channel, for example SMS or WhatsApp
    - Has a related messaging user who hasn’t opted out of this service
5. If all of these checks pass, messages are sent to all of the relevant customers to remind them about their upcoming appointment. The message itself is stored in the messaging component.
6. The omni-channel flow recognizes that this is an outbound messaging session and directs the request to the Field Service Customer Outreach Scheduling agent. The agent doesn’t show a welcome message and doesn’t verify the customer’s identity.
7. An engagement topic that connects the messaging session to the service appointment is created.
8. If the customer replies and asks to cancel or reschedule the appointment, Agentforce continues the conversation and helps them with their request.
9. The morning of the scheduled appointment, Agentforce sends a second reminder message to the customer.
10. Keep an eye on the conversations about these appointments in the [Agentforce Scheduling Supervisor View](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_supervisor_view_parent_studio.htm&release=264.0.0&type=5 "To make sure Field Service scheduling operations run smoothly, monitor live conversations between AI agents and customers.").