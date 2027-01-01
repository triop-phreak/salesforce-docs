---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf73d656550030b9d9ca0c8d8460988c6229fa0170b8b568f333c543cb28a646
title: Configure the Record-Triggered Flows for Waitlist Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management_configure_record_triggered_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_configure_record_triggered_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d42bc22e97c6a2987f21bd5ce8f75b35d733ecb16d95ed254dc494090c4bf280
description: Configure the record-triggered flow that sends waitlist appointment invitations to patients at the top of a waitlist. Then, configure a flow that updates the appointment status to Canceled if a patient doesn’t accept the appointment invitation before it expires.
products:
  - Health
release: "264"
---
# Configure the Record-Triggered Flows for Waitlist Management

Configure the record-triggered flow that sends waitlist appointment invitations to patients at the top of a waitlist. Then, configure a flow that updates the appointment status to Canceled if a patient doesn’t accept the appointment invitation before it expires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49058e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49058e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49058e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49058e66 ">To create or change public email template folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49058e66 ">Manage Public Classic Email Templates</td>

          </tr>
        </tbody>
      </table>

1. From Setup, use the Quick Find box to find and select **Flows**.
2. Configure the Manage Patient Waitlist flow.
    1. Click **New Flow**.
    2. Find and select the **Patient Waitlist: Start Waitlist Management** template.
    3. From the Toolbox, open the appointmentInvitationBaseURL input variable.
    4. In Default Value, enter the URL for the Experience Cloud page where you added the Book Waitlist Appointment flow. The URL must include your site and page.
        
        For example: https://patient.site.com/s/waitlistappointments.
    5. Click **Done**.
    6. If you’re using a custom email template rather than the default WaitlistAppointmentInvitation email template, then update the default value of the emailTemplateName input variable.
    7. Save the flow, enter a Flow API Name, and then activate the flow.
3. Configure the Expire Waitlist Appointment Invitations flow.
    1. From Flow Builder, click **New Flow**.
    2. Find and select the **Patient Waitlist: Expire Waitlist Appointment Invitations** template.
    3. In the Start element, open the Handle Expired Invitation scheduled path.
    4. Update the offset number to set how long the appointment invitation URL stays active. Make sure to select **Hours After**. This value must be the same as the default value in the invitationExpiryHours input variable.
    5. Save the flow, enter a Flow API Name, and then activate the flow.

Now that all the flows are activated, Waitlist Management is ready for use. You can now add participants to your waitlists.