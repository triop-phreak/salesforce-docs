---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6a99e9182b60c0586603f74613fb3ea6b3afdee179fecb2d730a0a2c8737ce7
title: Schedule Appointments Without Travel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_offsite_service_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_offsite_service_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46a2a3c921848969d2dafe818fc6f9bf95ba39efb232fa63ff47a9eeb2fbfa9e
description: Optimize your mobile workers’ schedules for increased productivity by marking service appointments as offsite when jobs can be done remotely, even if an address is specified. For example, remote technical assistance, filling out reports, or renewing health and safety certifications can be done from anywhere. No travel time is added to the schedule if a service appointment is marked as offsite or has no address, or if a resource absence has no address. Enhanced Scheduling and Optimization must be enabled.
products:
  - Field Service
release: "264"
---
# Schedule Appointments Without Travel

Optimize your mobile workers’ schedules for increased productivity by marking service appointments as offsite when jobs can be done remotely, even if an address is specified. For example, remote technical assistance, filling out reports, or renewing health and safety certifications can be done from anywhere. No travel time is added to the schedule if a service appointment is marked as offsite or has no address, or if a resource absence has no address. Enhanced Scheduling and Optimization must be enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44827e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44827e69 ">To mark an appointment as offsite:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44827e69 ">
              <p>Edit on service appointment</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Edit on the Offsite Appointment field</p>
            </td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. In Setup, go to Field Service Settings and make sure that Field Service Enhanced Scheduling and Optimization is enabled.
2. To mark an appointment as offsite, select **Offsite Appointment** on the service appointment record. For orgs created in Spring '23 and earlier you must add the Offsite Appointment field to the Service Appointment page layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note
    
    - If the Service Resource Availability work rule is configured with Travel From Home or Travel To Home at the expense of work time, and the last appointment of the day is an offsite appointment, scheduling an appointment at any time of the day results in a resource availability rule violation. This rule violation occurs because the appointment's travel time is calculated after the offsite appointment.
    - If the Service Resource Availability work rule is configured to have a fixed gap (minimum break time between service appointments), the Offsite Appointment setting is ignored on the service appointment record, such that travel time to the appointment is still calculated and displayed on the Gantt.
    - If there's no address on the service appointment or [resource absence](https://help.salesforce.com/s/articleView?id=service.fs_create_absences.htm&type=5&language=en_US), or if the service appointment is marked as offsite, the travel time is updated based on the last known location. If the resource absence overlaps with the shift end, optimization uses the resource's home base location to calculate the travel time. If an offsite appointment is the last appointment of the day and is scheduled to end at the same time or after the shift's end time, it’s assumed that the appointment is performed at the resource's home base. Travel time from the previous appointment is calculated to the home base location.
    - Scheduling appointments isn't supported for the day if two resource absences without addresses occur back-to-back at the end of the day. However, if an end-of-day resource absence follows two overlapping resource absences, the overlapping absences are ignored. In this case, the resource's home base is used to calculate travel time, and scheduling is allowed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example Before you send out a technician to a remote location, you try to resolve the customer’s issue by remote troubleshooting. Mark the appointment as offsite before booking the appointment so that no travel time is calculated for that appointment.

![A screenshot of the service resource map showing two service appointments marked as offsite](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_offsite_appointment_example.png)

The service resource map view shows the two appointments on the right side of the map marked as offsite, as no travel is calculated to and from these appointments.

Do you want the technician to perform administrative tasks at the end of the day? Before scheduling the appointment, mark the appointment as offsite.

![A screenshot of the service resource map that showing two service appointments marked as offsite](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_offsite_appointment_example_icon.png)

To highlight the offsite appointments, consider using an icon by populating the Gantt Icon field on the appointment with a URL pointing to an image. If an offsite appointment is the last appointment of the day, travel to the homebase is calculated.

#### See Also

- [Service Appointment Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_appointment_fields.htm&release=264.0.0&type=5 "Service appointments have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")