---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f91f21d8465b070c370c44bc476d637425fdebf5be618b2ccaa5fff784b8fc1d
title: Flow Screen Components and Actions Provided in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flow_screen_comp_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flow_screen_comp_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b174197d63a7ef5255a2b67a7468f617a79ac9126d27a04cd48cc1a2c3b6ef
description: Salesforce Scheduler provides additional flow screen components and actions to create flows and modify flows.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Components and Actions Provided in Salesforce Scheduler

Salesforce Scheduler provides additional flow screen components and actions to create flows and modify flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note To run Salesforce Scheduler flow screen components, you need [Lightning runtime](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_runtime.htm&type=5&language=en_US).

Flow screen components contain input and output attributes, which are stored in flow variables. You can edit the input attribute values to control the default values and options that appear on the screen. User actions on the screen determine the output attribute values. Salesforce Scheduler updates output attribute values in flow variables when users navigate to the next screen.

After you add flow screen components to capture user inputs, use actions to save the changes.

- **[Flow Screen Component: Add Service Appointment Attendees](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_add_service_appointment_attendees.htm&release=264.0.0&type=5)**  
    Users can add person account, contact, and lead records as attendees to a service appointment by using the Add Service Appointment Attendees component.
- **[Flow Screen Component: Appointment Booking Invitation Details](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_appt_booking_invitation_details.htm&release=264.0.0&type=5)**  
    With this component, users can specify the details of an appointment invitation.
- **[Flow Screen Component: Configure Rates](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_configure_rates.htm&release=264.0.0&type=5)**  
    Users can configure the rate card for selected work types and service territories by using the Configure Rates component.
- **[Flow Screen Component: Filter Service Appointment Reassignments](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_filter_service_appt_invitee_reassignments.htm&release=264.0.0&type=5)**  
    With this component, users can specify the criteria for bulk reassignment of service appointments.
- **[Flow Screen Component: Modify or Cancel Service Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_modify_or_cancel_service_appointment.htm&release=264.0.0&type=5)**  
    Users can modify and cancel service appointments by using the Modify or Cancel Service Appointment component.
- **[Flow Screen Component: Multi-Select Waitlist](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_multi_select_waitlist.htm&release=264.0.0&type=5)**  
    With this component, users can either select a list of work types or a list of service resources for a waitlist.
- **[Flow Screen Component: Payment Link](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_payment_link.htm&release=264.0.0&type=5)**  
    Users can generate a payment link to email or share using other communication channels by using the Payment Link component.
- **[Flow Screen Component: Payments Page](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_payments_page.htm&release=264.0.0&type=5)**  
    Users can enter their payment details to pay for service appointments by using the Payments Page component.
- **[Flow Screen Component: Preview Payment Configuration](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_preview_payment_configuration.htm&release=264.0.0&type=5)**  
    Users can preview the selected work types and service territories and their configured rates using the Preview Payment Configuration component.
- **[Flow Screen Component: Reassign Service Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_rasgn_service_appts.htm&release=264.0.0&type=5)**  
    With this component, users can select alternate service resources to reassign an existing service resource's service appointments to.
- **[Flow Screen Component: Review Inbound or Outbound Service Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_in_out_srvc_appt.htm&release=264.0.0&type=5)**  
    Enables licensed users and community users to view and modify a service appointment.
- **[Flow Screen Component: Review Service Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_srvc_appt.htm&release=264.0.0&type=5)**  
    Enables guest users to view a service appointment.
- **[Flow Screen Component: Review URL for Appointment Booking](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_review_url_for_appt_booking.htm&release=264.0.0&type=5)**  
    With this component, users can review the invitation URL that's created for an appointment booking.
- **[Flow Screen Component: Select Actionable List Member Status](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_actionable_list_mbr_status.htm&release=264.0.0&type=5)**  
    With this component, users can select the status for the actionable list members that are updated on the Actionable List screen.
- **[Flow Screen Component: Select Appointment Invitee](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_appt_invitee.htm&release=264.0.0&type=5)**  
    With this component, users can select a service resource for an appointment invitation.
- **[Flow Screen Component: Select Appointment Type](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_appt_type.htm&release=264.0.0&type=5)**  
    Enables users to select an appointment type, such as phone, branch, or video call.
- **[Flow Screen Component: Select Payment Parameters](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_payment_parameters.htm&release=264.0.0&type=5)**  
    Users can select an object (such as service territories or work types) to define their payment configuration by using the Select Payment Parameters component.
- **[Flow Screen Component: Select Service Appointment Time](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_appt_time.htm&release=264.0.0&type=5)**  
    Enables users to select a service appointment time.
- **[Flow Screen Component: Select Service Resource](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_resource.htm&release=264.0.0&type=5)**  
    Enables users to select a service resource (appointment attendee).
- **[Flow Screen Component: Select Service Resources](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_resources.htm&release=264.0.0&type=5)**  
    With the Select Service Resources Flow Screen component, users can select service resources (internal appointment attendees) for an account, case, lead, or opportunity record.
- **[Flow Screen Component: Select Service Resource and Service Appointment Time](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_resource_and_time.htm&release=264.0.0&type=5)**  
    Enables users to select a service resource (appointment attendee) and an appointment time.
- **[Flow Screen Component: Select Service Territory](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_srvc_territory.htm&release=264.0.0&type=5)**  
    Enables users to select a service territory (branch or office location).
- **[Flow Screen Component: Select Work Type Groups](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_worktype_groups.htm&release=264.0.0&type=5)**  
    Enables users to select a work type group (appointment topic) for a service appointment.
- **[Flow Screen Component: Send Appointment Invitation URL Email](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_send_appointment_invt_url_email.htm&release=264.0.0&type=5)**  
    With this component, users can compose an email with the generated appointment invitation URL and send the email to the selected actionable list members.
- **[Flow Screen Component: Service Appointment Confirmation](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_srvc_appointment_confirmation.htm&release=264.0.0&type=5)**  
    Users can use the Service Appointment Confirmation component to show the confirmation and summary information for a service appointment based on its action status.
- **[Flow Screen Component: Service Appointment Summary](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_service_appointment_summary.htm&release=264.0.0&type=5)**  
    Users can review service appointment details and enroll in or unenroll from the service appointment by using the Service Appointment Summary component.
- **[Flow Screen Component: Service Resource Availability](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_srvc_resource_availability.htm&release=264.0.0&type=5)**  
    Enables users to view the list of available service resources (appointment attendees) and select a service resource.
- **[Flow Action: Cancel Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_cancel_appointment.htm&release=264.0.0&type=5)**  
    Use the Cancel Appointment action to cancel appointments and to capture cancellation reasons.
- **[Flow Action: Create Appointment Payment Link](https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_create_appointment_payment_link.htm&release=264.0.0&type=5)**  
    Use the Create Appointment Payment Link action to generate a link to pay for a service appointment.
- **[Flow Action: Create Waitlist](https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_create_waitlist.htm&release=264.0.0&type=5)**  
    Use the Create Waitlist action to create waitlists.
- **[Flow Action: Save Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_save_appointment.htm&release=264.0.0&type=5)**  
    Use the Save Appointment action to create and modify appointments.
- **[Flow Action: Save Appointment Invitation Details](https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_save_appointment_invitation_details.htm&release=264.0.0&type=5)**  
    Use the Save Appointment Invitation Details action to save details of an appointment invitation and appointment invitee.
- **[Flow Action: Save Payment Configuration](https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_save_payment_configuration.htm&release=264.0.0&type=5)**  
    Use the Save Payment Configuration action to set the rate card for selected work types and service territories.