---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0569d52a0bc304f4d8c9df189abced263347e1ba8597814c8ee252ca86cb6a88
title: Considerations for Group Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_group_scheduling_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_group_scheduling_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f98286ec2bdfae164d9883f9b51cf9ae0fa8d25d025cacf9741265bab8e0dd2
description: Keep these considerations and limitaions in mind when working with Group Scheduling.
products:
  - Health
release: "264"
---
# Considerations for Group Scheduling

Keep these considerations and limitaions in mind when working with Group Scheduling.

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

## Configuration

- To create a group service appointment, you must configure both the Work Type and the Shift records with the group appointment category.
- You must set the attendee limit on the work type. Setting the attendee limit for the shift is optional.
- For Shift records, you can only use regular or group categories for group appointments. Drop In categories aren’t supported.
- To support group appointment management in My Appointments in the customer portal, grant customer portal users Service Appointment Attendee object access and field-level security on the Status and Attendee Type fields.
- The work type appointment category determines if a user can schedule a service appointment as a group appointment**.** To support group service appointments, the associated shift must also support group appointments. If the service appointment is scheduled as a group appointment, attendee limits apply.

## Appointment Management

- A single group service appointment can include a maximum of 50 attendees (patients + attendees combined).
- For virtual care, the maximum participant count is 8, including the primary patient and provider. This cap is applied with the appointment is created or modified.
- Guest customer portal users can’t create group appointments.
- Guest customer portal users can cancel appointments They can **Cancel for all** or choose **Unenroll yourself**, which removes the user from the appointment, but doesn’t cancel the appointment for other attendees.
- Attendees can’t modify group appointments. Only primary patients and service resources (providers) can modify group appointments.
- You can't add the primary patient as an attendee on the same service appointment. However, a provider can be both a service resource and an attendee.