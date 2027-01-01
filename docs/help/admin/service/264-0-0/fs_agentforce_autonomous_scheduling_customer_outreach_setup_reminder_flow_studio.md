---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdfd10053ffb6cd85cd7ac56fed17cc20c7adfbc8d74c67bdb2999b4e03009c7
title: Create the Interactive Appointment Reminder Flow for Customer Outreach in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_outreach_setup_reminder_flow_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_outreach_setup_reminder_flow_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8c26fcad1a049b14477f4d4f4eeaef986eaef8db60ecc9455c663ed90b9cac1
description: Create an appointment reminder flow that triggers the notification flow you created.
products:
  - Field Service
release: "264"
---
# Create the Interactive Appointment Reminder Flow for Customer Outreach in the New Agentforce Builder

Create an appointment reminder flow that triggers the notification flow you created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103697e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103697e84 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103697e84 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This task isn’t completed in the Salesforce Go setup and can be done manually.

The Field Service: Collect Service Appointments for Reminders flow is a Schedule-Triggered flow. Before you begin, review the [Schedule-Triggered Flow Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm&type=5&language=en_US).

1. In Setup, find and select **Flows**.
2. Open the **Field Service: Collect Service Appointments for Reminders** flow.
3. Click **Save As New Flow**.
4. Enter a label. The API name is populated for you.
5. Connect the notification flow.
    1. At the end of the flow, under the Yes path of the Does Contact Have Mobile Phone Number? Decision element, add a Subflow element.
    2. Select the notification flow that you created.
    3. Select to include the input values.
    4. For operationType, enter AppointmentReminder.
    5. Determine if you want to send a second reminder. For sendSecondReminder, select True or False.
    6. For serviceAppointmentId, select **Triggering ServiceAppointment > Service Appointment ID**.
6. Save and activate the flow.

You might see this warning after saving the flow:

**Warning:** For a schedule-triggered flow, specify the default workflow user in your org’s process automation settings.

**Explanation:** The Field Service: Collect Service Appointments for Reminders flow is a Schedule-Triggered flow that runs daily at 7:00 AM. Scheduled flows aren’t run by the logged-in user. Instead, the org’s Default Workflow User runs them. If that setting is empty, the flow has no user context to run under, which can cause it to fail or behave unpredictably at runtime.

**Solution:** From Setup, go to **Process Automation Settings**. Set the Default Workflow User to an active user, typically an admin or a dedicated integration or automation user.