---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56d172f2aca03cbe892d169f0238f42f434b423350e4039583c9ed7c155168d5
title: Create Work Types From the Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_create_work_types_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_create_work_types_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f402ec721c7ac99410afa0e5af3d2b5dd7cd7c926b5aed376d5c7a056a482589
description: Define the types of work that your team performs, including how long each one takes and which scheduling methods it supports.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create Work Types From the Record Page

Define the types of work that your team performs, including how long each one takes and which scheduling methods it supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9470e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9470e64 ">To create work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9470e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

A work type is a template for a kind of appointment. A work type sets how long the appointment takes, which scheduling methods apply, the linked scheduling objects, the required skills, and so on.

1. From the App Launcher, find and select **Work Types**.
2. Click **New**.
3. In the New Work Type window, enter a name in **Work Type Name**.
4. Optionally, enter a **Description**.
5. In **Estimated Duration**, enter how long the work takes.
6. In **Duration Type**, select the unit for the estimated duration. The default is **Hours**.
7. Optionally, set the appointment timing fields.
    
    - **Appointment Start Time Interval (Min)**: Enter the interval, in minutes, between appointment start times.
    - **Attendee Limit**: For group appointments, enter the maximum number of attendees up to 50.
    - **Block Time Before Appointment** and **Block Time Before Unit**: Enter the time to block before an appointment, and select the unit. The default unit is **Minute(s)**.
    - **Block Time After Appointment** and **Block Time After Unit**: Enter the time to block after an appointment, and select the unit. The default unit is **Minute(s)**.
    - **Timeframe Start** and **Time Frame Start Unit**: Enter the start of the time frame, and select the unit. The default unit is **Day(s)**.
    - **Timeframe End** and **Time Frame End Unit**: Enter the end of the time frame, and select the unit. The default unit is **Day(s)**.
    - **Auto-Create Service Appointment**: Select to automatically create a service appointment.
    - **Due Date Offset**: Enter the number of days after the created date that auto-created service appointments are due. By default, the due date is seven days after the created date.
8. **Scheduling Method**: Specify whether the work type applies to on-site scheduling, field scheduling, or both types of scheduling.
    
    The selected scheduling methods control what scheduling options are displayed to users when they schedule a new appointment. For example, if you select both, then when scheduling an appointment, a user can select either on-site or field.
9. **Scheduling Object**: The object that users create and manage when they book this type of appointment.
    
    For example, Visit, Interaction, or Service Appointment. If these objects don't appear in the picklist, see [Add Schedulable Object Picklist Values](https://help.salesforce.com/s/articleView?id=service.wfs_add_schedulable_object_values.htm&release=264.0.0&type=5 "Add the objects that Workforce Scheduling creates for on-site and field appointments to the schedulable object picklists on the Work Type object."). The scheduling object defines which objects Workforce Scheduling creates when a user schedules an appointment. For example, if you select **Visit** for the field scheduling method and a user schedules a new field appointment from a case, Workforce Scheduling creates a visit record. It also creates the underlying service appointment and parent work order automatically and associates them with the visit.
10. **Allow walk-ins**: Add support for walk-in customers that your greeters can manage using lobby management.
11. **Allow group appointments**: Schedule appointments in which multiple people can enroll.
12. Save your work type.