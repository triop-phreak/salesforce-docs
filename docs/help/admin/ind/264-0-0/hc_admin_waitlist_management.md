---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 018995b01325c7254b3e471a33e6c1b453d1d253a2a02ef82660625abcb92bbf
title: Waitlist Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 268426063bfb6da108cf42e48035e57168ec683cdad32a261a5c27cc7610fd60
description: Reduce delays and improve access to care by sending automated appointment invitations to patients on a waitlist when appointment slots become available. Add patients to the waitlist quickly and easily, and prioritize the patients based on patient wait time. Patients can accept or decline appointment invitations from your organization’s patient self-scheduling portal.
products:
  - Health
release: "264"
---
# Waitlist Management

Reduce delays and improve access to care by sending automated appointment invitations to patients on a waitlist when appointment slots become available. Add patients to the waitlist quickly and easily, and prioritize the patients based on patient wait time. Patients can accept or decline appointment invitations from your organization’s patient self-scheduling portal.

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
    </table>

Waitlist Management is enabled by default and is available for use in any org where Health Cloud is enabled.

Waitlist Management supports appointments with single providers out of the box. It doesn't support multiresource, multistep, or recurring appointments out of the box.

## Example of the Waitlist Management User Experience

Charles Green has an appointment for knee surgery in three months time. This is the earliest time available. He requests an earlier appointment if possible. His customer care rep adds him to the waitlist for knee surgeries at Hospital A. The customer care rep creates a waitlist participant record for Charles. This record specifies the waitlist participant status (Unassigned) and work type (Knee Surgery).

One month passes and Charles reaches the top of the waitlist. A knee surgery appointment due to take place at Hospital A is canceled. Charles receives an email that invites him to accept this appointment. However, he doesn’t see the email in time. When he views the appointment details via Hospital A’s patient self-scheduling portal, he sees that his invitation has expired. Meanwhile, the next patient on the waitlist receives the appointment invitation and they accept it.

Charles still has his original appointment, but it’s two months away.

Two weeks pass and fortunately for Charles, another knee surgery appointment is canceled. He receives an email invitation again, and this time he confirms the appointment within a couple of hours. He’s now set for knee surgery six weeks earlier than his original appointment, which is canceled because he accepts the waitlist appointment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Waitlist Management sends an email to a patient when an appointment is canceled. Each licensed Salesforce org can send single emails to a maximum of 5,000 external email addresses per day based on Greenwich Mean Time (GMT). To learn more, see [Overview of Salesforce Email Limit Types](https://help.salesforce.com/s/articleView?id=000386730&type=1&language=en_US) and [Increase the Daily Single Email Message limit for your organization](https://help.salesforce.com/s/articleView?id=000386765&type=1&language=en_US).

- **[Learn about the Patient Waitlist Flows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_flows.htm&release=264.0.0&type=5)**  
    Learn about the flows that help you manage patient waitlists. Configure and activate three of the flows from flow templates. The flows are easy to find in Flow Builder as the name of each flow is prepended by “Patient Waitlist”. The flow templates are only supported in Salesforce Scheduler.
- **[Turn on Waitlist Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_enable_waitlist_management.htm&release=264.0.0&type=5)**  
    Turn on Waitlist Management settings to get started with Waitlist Management. Follow the guided steps to share waitlist-related data with authenticated users and create appointment category, visit type, and waitlist records. Waitlist Management is enabled by default and is available for use in any org where Health Cloud is enabled.
- **[Share Waitlist Data with Authenticated Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_share_waitlist_data.htm&release=264.0.0&type=5)**  
    Create a profile or update an existing profile to assign the permissions that portal users require to access Waitlist Management objects and flows. Waitlist Management is only available for authenticated portal users.
- **[Create an Appointment Category and Visit Types for Waitlist Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_create_appointment_category_and_visit_types.htm&release=264.0.0&type=5)**  
    Follow these prerequisite steps to prepare your org for Waitlist Management.
- **[Create a Patient Waitlist](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_create_patient_waitlist.htm&release=264.0.0&type=5)**  
    Create a patient waitlist based on a combination of appointment visit type and service territory. We recommend you create a waitlist before you configure and activate the Patient Waitlist flows. Doing so avoids a scenario where the Start Waitlist Management flow is triggered but there’s no waitlist available.
- **[Configure Your Experience Cloud Site for Waitlist Appointments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_configure_experience_site_for_waitlist_management.htm&release=264.0.0&type=5)**  
    Configure the Patient Waitlist: Book Waitlist Appointment flow for patients to accept or decline their waitlist appointment invitations. Set up a page for the flow on your Experience Cloud site.
- **[Configure the Record-Triggered Flows for Waitlist Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_configure_record_triggered_flows.htm&release=264.0.0&type=5)**  
    Configure the record-triggered flow that sends waitlist appointment invitations to patients at the top of a waitlist. Then, configure a flow that updates the appointment status to Canceled if a patient doesn’t accept the appointment invitation before it expires.
- **[Set Custom Criteria to Prioritize Participants on a Patient Waitlist](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_set_waitlist_order_criteria.htm&release=264.0.0&type=5)**  
    The created date of waitlist participant records determines the order of patients on a waitlist. Create your own ordering logic to incorporate factors such as priority into the patient order.