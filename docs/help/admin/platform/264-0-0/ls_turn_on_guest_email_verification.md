---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6471376aa9022336b98f3a8286233f2f572d4fb4cb86a60cac15a92734659791
title: Turn On Email Verification for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_turn_on_guest_email_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 231aae33878eb5fd7023071119dc112041b0785487eeb108d58368edf128af37
description: Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Turn On Email Verification for Guest Users

Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37471e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37471e66 ">To turn on Email Verification for Guest Users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37471e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important After you turn on this setting, guest flows that don’t verify the guest’s email address can’t book, modify, or cancel service appointments. Before you turn on the setting, update and test every flow that guest users run to book, modify, or cancel appointments.

- The standard Inbound New Guest Appointment, Modify Guest Service Appointment, and Book Appointment from Invitation flows include the OTP Validation Flow subflow.
- Flows that you created from earlier versions of these templates don’t include the subflow. Add the OTP Validation Flow subflow to each of these flows. Then, set the Verification ID input of each action that saves or cancels a service appointment to the verificationId output of the subflow.

The OTP Validation Flow subflow emails the guest a 6-digit code and checks the code that the guest enters. When this setting is on, Salesforce Scheduler saves or cancels a guest user’s service appointment only if the request includes a verification ID from a session that was verified for the guest’s email address. A verified session lasts 15 minutes. When this setting is off, flows that include the subflow still ask guests for a code, but Salesforce Scheduler doesn’t check the verification ID when it saves or cancels the appointment. This setting applies only to guest users.

When this setting is on, guest users also need a verification ID to:

- Enroll in or unenroll from a group appointment.
- See the service resources for their service appointment on the Select Service Appointment Time screen.
- See the payment details of their service appointment.

1. From Setup, in the Quick Find box, enter Salesforce Scheduler, and then select **Salesforce Scheduler Settings**.
2. Turn on **Email Verification for Guest Users**.

If a guest’s verification ID is missing or expired, or was verified for a different email address, the action that saves or cancels the appointment fails with this error: "Your email verification has expired or is invalid. Verify your email again and retry."

#### See Also

- [Salesforce Scheduler Standard Flow Templates](https://help.salesforce.com/s/articleView?id=platform.ls_provided_flows.htm&release=264.0.0&type=5 "The Salesforce Scheduler standard flow templates walk users or customers through scheduling, modifying, and canceling appointments.")
- [Configure the Inbound New Guest Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_configure_inbound_new_guest_appointment_flow.htm&release=264.0.0&type=5 "Assign email notification templates that are sent to the guest users when they create an appointment. The email notification templates include a link that invokes the Modify Guest Service Appointment flow. To invoke the flow, set the URL for the experience site that has the Modify Guest Service Appointment flow added.")
- [Configure the Modify Guest Service Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_configure_modify_guest_service_appointment.htm&release=264.0.0&type=5 "Assign the confirmation email notification templates that are sent to the guest users when they modify or cancel their appointments. The email notification templates include a link that invokes the Inbound New Guest Appointment flow. To invoke the flow, set the URL for the experience site that has the Inbound New Guest Appointment flow added.")