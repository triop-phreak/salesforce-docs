---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 683bdf9205ff7816bdae110e2c984fde64172b109b4da27cfdc97aee4ccb9d02
title: Configure the Enroll and Unenroll Service Appointment Attendees Flow for Experience Site Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_configure_enroll_and_unenroll_svc_appt_attnd_flow_for_exp_site_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_configure_enroll_and_unenroll_svc_appt_attnd_flow_for_exp_site_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98658cf599b3f95b1746010910e9eb71bf0bcfe6292482175af07ca8331704bb
description: To create experience site URLs for group appointment enrollment and to send emails to your users when they enroll to a group appointment, configure the Enroll and Unenroll Service Appointment Attendees flow.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure the Enroll and Unenroll Service Appointment Attendees Flow for Experience Site Setup

To create experience site URLs for group appointment enrollment and to send emails to your users when they enroll to a group appointment, configure the Enroll and Unenroll Service Appointment Attendees flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51493e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51493e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51493e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51493e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51493e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. To edit the Enroll and Unenroll Service Appointment Attendees flow, click the name of the flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you edit a flow, you must deactivate it.
    
    The flow opens in the flow builder and you can edit it.
3. In the Flow Builder, under Toolbar, click **Manager**.
4. Under Variables, set these variables.
    1. Set the emailTemplate variable to SalesforceSchedulerGroupApptEmailTemplate.
    2. Set the unenrollUrlPrefix variable to the group appointment unenrollment URL prefix.
5. If guest users run the flow, make sure that it verifies their email address.
    
    When Email Verification for Guest Users is turned on, guest users must verify their email address with a one-time password (OTP) before they can enroll in or unenroll from a group appointment. The standard Enroll or Unenroll Service Appointment Attendees flow includes the OTP Validation Flow subflow. If you created your flow from an earlier version of the template, add the OTP Validation Flow subflow. Then, set the Verification ID input of the Save Service Appointment Attendees action to the verificationId output of the subflow. See [Turn On Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5 "Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.").
6. On the header of the flow builder, click **Save As**.
7. Enter a label and API name for the flow.
8. Save your changes, and then activate the flow.