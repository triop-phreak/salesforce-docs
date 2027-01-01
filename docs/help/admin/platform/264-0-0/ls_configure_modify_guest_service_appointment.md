---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1ee849fa4b700d8534f072707c840377b25792f9409b34de269059124a75ba7
title: Configure the Modify Guest Service Appointment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_configure_modify_guest_service_appointment.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_configure_modify_guest_service_appointment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9b827a1651312c0534305f9a09d7b94e021608266c3a1dbd9d65beca03d2ce5
description: Assign the confirmation email notification templates that are sent to the guest users when they modify or cancel their appointments. The email notification templates include a link that invokes the Inbound New Guest Appointment flow. To invoke the flow, set the URL for the experience site that has the Inbound New Guest Appointment flow added.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure the Modify Guest Service Appointment Flow

Assign the confirmation email notification templates that are sent to the guest users when they modify or cancel their appointments. The email notification templates include a link that invokes the Inbound New Guest Appointment flow. To invoke the flow, set the URL for the experience site that has the Inbound New Guest Appointment flow added.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14037e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14037e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14037e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14037e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14037e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. To edit the Modify Guest Service Appointment flow, click the name of the flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you edit a flow, you must deactivate it.
    
    The flow opens in the flow builder and you can edit it.
3. In the Flow Builder, under Toolbar, click **Manager**.
4. Under Variables, set these variables:
    1. Set the ModifyAppointmentEmailTemplate variable to SalesforceSchedulerModifyApptEmailTemplate.
    2. Set the ModifyAppointmentFlowUrl variable to the URL configured in the experience site for modifying guest appointments.
    3. Set the CancelAppointmentEmailTemplateName variable to SalesforceSchedulerCancelApptEmailTemplate.
    4. Set the CreateServiceAppointmentUrl variable to the URL configured in the experience site for creating guest appointments.
5. Under Actions, click **Save Service Appointment**.
6. In the Set Input Values for the Selected Action section, set up these fields.
    1. Include the Modify Service Appointment Email Template field and set the ModifyAppointmentEmailTemplate variable as its value.
    2. Include the Modify Service Appointment URL field and set the ModifyAppointmentFlowUrl variable as its value.
    3. Include the Service Appointment Token field and set the svcApptToken variable as its value.
    4. Confirm that the Verification ID field is included and that its value is the verificationId variable.
        
        The OTP Validation Flow subflow sets this variable after the guest verifies their email address. When Email Verification for Guest Users is turned on, the appointment isn’t saved without a verified ID.
7. Under Actions, click **Cancel Service Appointment**.
8. In the Set Input Values for the Selected Action section, set up these fields.
    1. Include the Modify Service Appointment Email Template field and set the CancelAppointmentEmailTemplateName variable as its value.
    2. Include the Create Service Appointment URL field and set the CreateServiceAppointmentUrl variable as its value.
    3. Confirm that the Verification ID field is included and that its value is the verificationId variable.
        
        The OTP Validation Flow subflow sets this variable after the guest verifies their email address. When Email Verification for Guest Users is turned on, the appointment isn’t canceled without a verified ID.
9. Under Screens, click **Display Cancellation Confirmation**.
10. Under Screen Properties, expand Configure Footer, deselect Show Footer, and then click **Done**.
11. Under Screens, click **Display Service Appointment Modifying Confirmation**.
12. Under Screen Properties, expand Configure Footer, deselect Show Footer, and then click **Done**.
13. On the header of the flow builder, click **Save As**.
14. Enter a label and API name for the flow.
15. Save your changes, and then activate the flow.

#### See Also

- [Turn On Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5 "Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.")