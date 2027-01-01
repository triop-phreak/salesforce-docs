---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48bd79088f033c750f2cb71ba4b2e7dae3258be9467b0ee0bf618a9aff714a6e
title: Configure the Inbound New Guest Appointment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_configure_inbound_new_guest_appointment_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_configure_inbound_new_guest_appointment_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9faabdbaefe770dc7dd698c42a7bec1acbd325872e9b1ca9fc531baca73c4a95
description: Assign email notification templates that are sent to the guest users when they create an appointment. The email notification templates include a link that invokes the Modify Guest Service Appointment flow. To invoke the flow, set the URL for the experience site that has the Modify Guest Service Appointment flow added.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure the Inbound New Guest Appointment Flow

Assign email notification templates that are sent to the guest users when they create an appointment. The email notification templates include a link that invokes the Modify Guest Service Appointment flow. To invoke the flow, set the URL for the experience site that has the Modify Guest Service Appointment flow added.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38671e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38671e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38671e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38671e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38671e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. To edit the Inbound New Guest Appointment flow, click the name of the flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you edit a flow, you must deactivate it.
    
    The flow opens in the flow builder and you can edit it.
3. In the Flow Builder, under Toolbar, click **Manager**.
4. Under Variables, set these variables.
    1. Set the createAppointmentEmailTemplate variable to SalesforceSchedulerCreateApptEmailTemplate.
    2. Set the modifyAppointmentFlowUrl variable to the URL configured in the experience site for modifying guest appointments.
5. Under Actions, click **Save Appointment**.
6. In the Set Input Values for the Selected Action section, set up these fields.
    1. Include the Create Appointment Email Template field and set the createAppointmentEmailTemplate variable as its value.
    2. Include the Modify Appointment Flow URL field and set the modifyAppointmentFlowUrl variable as its value.
    3. Confirm that the Verification ID field is included and that its value is the verificationId variable.
        
        The OTP Validation Flow subflow sets this variable after the guest verifies their email address. When Email Verification for Guest Users is turned on, the appointment isn’t saved without a verified ID.
7. On the header of the flow builder, click **Save As**.
8. Enter a label and API name for the flow.
9. Save your changes, and then activate the flow.

#### See Also

- [Turn On Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5 "Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.")