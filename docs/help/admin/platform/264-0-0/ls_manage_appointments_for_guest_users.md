---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32f10b2443c5d568fbe283c9dc31e7506a7d56fe3c53d7a863b0d8cbe798a087
title: Guest Service Appointment Management in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_manage_appointments_for_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_manage_appointments_for_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6427734a4aed2410879d6eeb1dacd3da2b8b549cab55f5e9bde6b0d6257d1ee4
description: Guest users can modify appointments to reschedule them or change service resources, and cancel appointments. To notify guest users of their scheduled appointment, configure email notifications by using the available email templates. The email templates include the links that invoke the flow that modifies and cancels a guest user service appointment. If a guest user cancels the appointment, the confirmation email template includes a link to create another appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Guest Service Appointment Management in Salesforce Scheduler

Guest users can modify appointments to reschedule them or change service resources, and cancel appointments. To notify guest users of their scheduled appointment, configure email notifications by using the available email templates. The email templates include the links that invoke the flow that modifies and cancels a guest user service appointment. If a guest user cancels the appointment, the confirmation email template includes a link to create another appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Keep these things in mind when managing guest service appointments.

- Guest users receive email notifications only when they create service appointments by using the Inbound New Guest Appointment flow. If guest users create a service appointment by using another flow, they can’t modify or cancel their appointment themselves.
- Guest users can modify or cancel their service appointment only by using the link in the appointment confirmation email. If they don’t receive the email, they must ask the service resource with whom they’ve scheduled the appointment to modify or cancel the appointment.
- In flows that include the OTP Validation Flow subflow, guest users verify their email address before they book, modify, or cancel a service appointment. Salesforce Scheduler emails the guest a 6-digit verification code that expires in 15 minutes. After five incorrect attempts, the guest must request a new code. To require this verification, [turn on Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5 "Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.").
- Confirmation emails that guest users receive for creation, modification, and cancellation of their service appointments don’t include an ICS file.
- If guest users create an appointment by using Salesforce Scheduler APIs, they don’t receive email notifications.
- Guest users can’t modify or cancel their service appointments by using Salesforce scheduler APIs.
- Email templates available for guest user appointment notifications include only the WorkType, ServiceResource, User, and ServiceAppointment merge fields.
- Salesforce Scheduler treats a guest as a lead, so it sends notification emails only when the parent record is a lead. If you configure a different object as the parent record, such as a person account, guests don’t receive emails.
- To send email notifications to guest users, customers must create an organization-wide email address. Ensure that the email address is verified and that the customers select the Default No-Reply Address value for the Purpose dropdown.
- In the Modify Guest Service Appointment flow, if you set both the ModifyApptAnonymously and AllowSvcResourceSelection variables to true, then modifying the service appointment anonymously can result in unexpected behavior.
- Salesforce Scheduler sends the notification emails when the flow runs in the guest context and not in the system context. See [Flow Run Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context.htm&type=5&language=en_US).

- **[Modify a Guest Service Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_modify_guest_appointment.htm&release=264.0.0&type=5)**  
    Guest users can reschedule a service appointment to change the appointment date and time or the selected service resources.
- **[Cancel a Guest Service Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_cancel_guest_appointment.htm&release=264.0.0&type=5)**  
    Guest users can cancel a service appointment that they create.

#### See Also

- [Manage Access to Salesforce Scheduler Flows](https://help.salesforce.com/s/articleView?id=platform.ls_provide_flow_access_to_profiles.htm&release=264.0.0&type=5 "Use flow access to limit users who can edit and run flows, with the Salesforce Scheduler Flow process type, based on their user records, profiles, or permission sets. To apply more granular security to an individual flow, override the default behavior of the flow. And then grant access to the flow based on user profiles or permission sets.")
- [Set Up Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_manage_orgwide_email_addresses.htm&type=5&language=en_US)
- [Turn On Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5 "Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.")