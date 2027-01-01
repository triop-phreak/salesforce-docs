---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0f74a940eec60190b51a00d282f958d72412542d87c78bef08b55cfe55bbe81
title: Use Status Categories to Share Appointments with Assigned Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_use_status_categories_share_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_use_status_categories_share_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 175ee37e1d925383846f5063bfefa7b0991204ac0b7af44ccb069c820988b9a1
description: Use status categories to give service resources access to the appointments that they're assigned to — directly or using the Salesforce calendar.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Use Status Categories to Share Appointments with Assigned Resources

Use status categories to give service resources access to the appointments that they're assigned to — directly or using the Salesforce calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13730e62">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13730e62 ">To set up resource sharing:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13730e62 ">Workforce Scheduling Admin</td>

        </tr>
      </tbody>
    </table>

Use appointment status categories to share appointments and sync calendars so that your assigned service resources can see their work and their true availability.

- Appointment sharing: give assigned service resources access to the records for the work they're assigned to.
- Calendar sync: reflects that work as events on the Salesforce calendar and reflects personal calendar events back as blocked time in Workforce Scheduling.

Both features use the same service appointment status categories that you configure.

## Appointment Sharing with Service Resources

When you assign a service resource to a job, the resource needs access to the appointment's data to do the work. Appointment sharing grants that access when your org uses a private or read-only sharing model. Sharing is driven by the service appointment status categories that you configure. When a service appointment changes to a configured status category, Workforce Scheduling shares the service appointment with the assigned resource. Workforce Scheduling also shares the related work order, work order line item, and the associated visit and interaction. When the service appointment's status leaves the configured categories, Workforce Scheduling removes that access. This behavior keeps resources focused on active work and limits access to appointments that they're no longer assigned to handle.

## Calendar Sync

Service resources often manage their availability in a calendar rather than in Workforce Scheduling, so their scheduled work also appears there. Calendar sync integrates with the Salesforce calendar, and from the Salesforce calendar you can extend to other tools as needed. When a service appointment is in a configured status category, Workforce Scheduling creates a corresponding event on the Salesforce calendar. When the appointment is rescheduled or its time changes, Workforce Scheduling updates the event. Resource absences also create calendar events. Calendar sync uses the same status categories as appointment sharing, so both features respond together. For example, if you configure a cancellation status category, moving an appointment into it stops sharing the appointment and removes its calendar event.

When a service resource creates a personal calendar event, it becomes a locked resource absence. The dispatcher can then see that the resource is busy at that time but can't change that block. Together, these give the dispatcher a unified view of the resource's availability across scheduled work, absences, and personal commitments.

## Event Locking and Resource Availability

Workforce Scheduling keeps service appointments and resource absences as the system of record for schedule changes. Events created from them are locked, so you edit the service appointment or resource absence, not the event derived from it. Three relationships keep availability consistent:

- A service appointment creates a locked calendar event.
- A resource absence creates a locked calendar event.
- A personal event created directly on the calendar creates a locked resource absence in Workforce Scheduling.

- **[Share Appointments with Service Resources](https://help.salesforce.com/s/articleView?id=service.wfs_share_appointments_with_resources.htm&release=264.0.0&type=5)**  
    Give assigned service resources access to the service appointments they're assigned to, based on the appointment's status.
- **[Sync Appointments to Resource Calendars](https://help.salesforce.com/s/articleView?id=service.wfs_sync_appointments_to_resource_calendars.htm&release=264.0.0&type=5)**  
    Create Salesforce calendar events for assigned service appointments so that service resources see their scheduled work on their calendar.