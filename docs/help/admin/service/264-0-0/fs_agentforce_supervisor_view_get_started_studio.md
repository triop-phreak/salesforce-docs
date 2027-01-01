---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fac7bda1f55ebae0bb558470779fd9c64c76c26a954f4419911adbf67c75f9b
title: Get Started with Agentforce Scheduling Supervisor View in the New Agentforce Builder for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_supervisor_view_get_started_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_supervisor_view_get_started_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fd7bc1cb2191b99b37362fe10f15e6d0daf6c8397a73f68c018f90ecdd4b3a2
description: Learn about Agentforce Scheduling Supervisor View.
products:
  - Field Service
release: "264"
---
# Get Started with Agentforce Scheduling Supervisor View in the New Agentforce Builder for Field Service

Learn about Agentforce Scheduling Supervisor View.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Agentforce Scheduling Supervisor View is available only when the Field Service Managed Package is installed.

Before you begin, make sure to assign the [required permissions](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_perms_studio.htm&release=264.0.0&type=5 "Create and assign permissions to users.").

With Agentforce Scheduling Supervisor View, dispatchers can easily monitor real-time conversations between AI agents and customers in one place. They can use this view to track scheduling requests and customer responses and make sure agents complete tasks effectively. When a representative is needed, dispatchers can also step in and take over ‌escalated conversations.

For example, a technician calls in to say that they can’t make it to their 5:30 PM appointment. The dispatcher needs to move the appointment, so they click the **Rebook with Agentforce** action in the dispatcher console. A few hours pass, and the dispatcher wants to know what’s happening with the appointment. Was it rebooked? Did the customer reply? Did they confirm a new time? The dispatcher clicks the Agentforce Scheduling Supervisor View icon where they can see the status of the conversation linked to the service appointment.

Agentforce Scheduling Supervisor View includes three tabs that show information related to live, escalated, and completed conversations. For each conversation, it shows information related to the linked service appointment, service territory, account, and contact. It also shows the messaging session linked to the service appointment and other relevant details.

![Agentforce Scheduling Supervisor View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_supervisor_view.png)

## Considerations and Limitations for Agentforce Scheduling Supervisor View

Review these limitations and considerations.

- The view is supported only for these Field Service standard agent actions that use the Engagement Topic object. This object links service appointments to messaging sessions.
    
    - Schedule Appointment for Field Service
    - Cancel Appointment for Field Service
    
    Conversations that use other agent actions aren’t included and don’t show up in the view.
- If you create custom agent actions that include the Engagement Topic object in the flow, you can ‌see conversations that use these actions.
- If you remove the Get Engagement Topics for Field Service agent action from the agent, Customer Outreach conversations don’t show up in the view.
- If you remove the Engagement Topic elements from these flows, conversations don’t show up in the view.
    
    - Field Service: Schedule Service Appointment flow
    - Field Service: Cancel Service Appointment flow
    - Field Service: Notify Customer flow
    
    Here’s an example of the Engagement Topic object included in the Field Service: Cancel Service Appointment flow.
    
    ![Engagement Topic Object in Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_supervisor_view_engagement_topic.png)
- Each messaging session that shows in this view is linked to a service appointment via the Engagement Topic object. When a messaging session references multiple service appointments, each service appointment is linked to that messaging session via a separate Engagement Topic record and shows as a separate conversation in the view.
- When a conversation includes scheduling changes to multiple service appointments and only one of the linked appointments requires escalation, the Escalated Conversations tab shows escalations for all the appointments discussed in that conversation.
- The time zone of each conversation is based on the time zone of the service appointment’s service territory.
- The view shows only conversations that are linked to service appointments.
- The view shows conversations based on the service territories loaded on the Gantt. If none were loaded, or if the view wasn’t opened directly from the Gantt, it shows conversations for all the service territories that the user has access to.
- The view shows conversations only from the last 72 hours.
- Each tab shows up to 1,000 conversations. If there are more than ‌1,000 conversations, the tab counter shows the total number. For example, if you have 2,000 conversations, the view shows the 1,000 most recent ones, but the number at the top of the tab shows 2,000.
- Conversations with [voice-enabled agents](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_initiated_create_agent_voice_studio.htm&release=264.0.0&type=5 "Let customers call in and speak with Agentforce to schedule, reschedule, cancel, or get information about an appointment. For complex requests that can’t be resolved by Agentforce, the conversation is seamlessly escalated to a service rep.") don’t appear in the Agentforce Scheduling Supervisor View.