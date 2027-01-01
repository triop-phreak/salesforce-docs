---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baff26aa84106726bf9af2830cb0a9620b38eb9b45f0e17a42a3564b149a3839
title: Set Up Automatic Status Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_automatic_status_change_beta_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_automatic_status_change_beta_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9833e47d7a7c3f74541f481272e4080efdb6717ed37350da871af742617fde56
description: Accurate and on-time status changes are a key part of field operations workflow. With Automatic Status Change, mobile workers can focus on their jobs and work more efficiently while the Field Service mobile app tracks status changes for them. For the back office, accurate status changes give better insight into the activity in the field without creating more work for mobile workers.
products:
  - Field Service
release: "264"
---
# Set Up Automatic Status Change

Accurate and on-time status changes are a key part of field operations workflow. With Automatic Status Change, mobile workers can focus on their jobs and work more efficiently while the Field Service mobile app tracks status changes for them. For the back office, accurate status changes give better insight into the activity in the field without creating more work for mobile workers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160337e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160337e78 ">To customize Automatic Status Change settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160337e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Automatic Status Change is triggered at three points depending on location and time for today’s appointments.

- When the mobile worker is traveling toward the first appointment of the day or traveling to their next appointment.
    
    The traveling status change for the first appointment is triggered only if the mobile worker:
    
    - Has traveled 80% of the distance to the service appointment.
    - Is traveling within 1 hour before the appointment is scheduled to start.
- When the mobile worker arrives at the location of the appointment.
- When the mobile worker has finished an appointment. If another appointment is on the schedule, the next appointment’s status changes to En Route, regardless of the mobile worker’s distance from the appointment or the time remaining before the appointment starts.

Before you begin:

- Make sure that your mobile workers set the location permission on their device to **Always**.
- Automatic Status Change only supports the default list view. To show service appointments for one mobile worker in the default list view, in the Owner filter, select **My Service Appointments**.

1. From Setup, in the Quick Find box, enter Field Service Mobile, and then select **Field Service Mobile Settings**.
2. Edit the required settings.
3. Scroll down to the Automatic Status Change settings.
    
    ![Automatic Status Change settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_asc_settings.png)
4. Select a mode.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Manual</strong></td><td class="slds-cell-wrap">The mobile worker must cancel or confirm the change.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Timed</strong></td><td class="slds-cell-wrap">The mobile worker can cancel or confirm the change. If no action is taken, the status changes when the timer ends.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Automatic</strong></td><td class="slds-cell-wrap">The mobile worker is informed about the change after it happens.</td></tr></tbody></table>
5. For Radius in Meters, enter the service appointment radius (100–5,000 meters) that can trigger status changes.
6. For Time Limit in Minutes, enter the amount of time (1–60 minutes) before an appointment’s scheduled start time or actual end time that can trigger a status change.
7. For Cancellation or Dismissal Timer in Seconds, enter the duration (10–600 seconds) that the timer is visible. After this time, the status changes automatically and can’t be canceled. This setting is only for Timed mode.
8. For Traveling Status, enter the status that indicates that a mobile worker is traveling to a service appointment.
9. For On-Site Status, enter the status that indicates that a mobile worker is at a service appointment.
10. For Completed Status, enter the status that indicates that a mobile worker completed a service appointment.
11. Save your changes.

Consider these points when you’re setting up Automatic Status Change.

- If you’re using Automatic Status Change and Appointment Assistant Real-Time Location, it’s recommended to enter a small radius in Radius in Meters. A small radius ensures that Appointment Assistant customers can see the mobile worker’s location up until the worker’s close to the appointment.
- If you’re using mobile flows, Automatic Status Change can cause a conflict with these flows. It’s recommended to run status-related flows on the server.

#### See Also

- [Automatic Status Change](https://help.salesforce.com/s/articleView?id=service.mfs_automatic_status_change_user.htm&release=264.0.0&type=5 "Receive in-app updates that notify you of automatic status changes.")
- [Configure Field Service Settings for Real-Time Location](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_fs_settings.htm&release=264.0.0&type=5 "Allow worker tracking and customer messaging in your Field Service settings.")
- [Add Flows to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_flow.htm&type=5&language=en_US)