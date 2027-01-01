---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 986fbc2bf326291bb65e12b87c79e9f2ebc09250060a6c88c3383506666226c5
title: Create Work Types in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_work_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_work_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4099652edfb8d6b429446b83ec487163da452efb3b6cee6dcb3c66b0f1053e13
description: Work types are templates that are included in a work type group —appointment topic— and service territory —branch location, saving you time and making standardizing your appointment scheduling easier. You can set parameters such as the default appointment duration, buffers before and after your appointment, and the appointment availability horizon.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Work Types in Salesforce Scheduler

Work types are templates that are included in a work type group —appointment topic— and service territory —branch location, saving you time and making standardizing your appointment scheduling easier. You can set parameters such as the default appointment duration, buffers before and after your appointment, and the appointment availability horizon.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11267e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">To view the Work Types tab and work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">Read on work types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">To create work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">Create on work types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">To edit work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">Edit on work types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">To delete work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">Delete on work types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">To view service territory work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11267e66 ">Read on service territories AND Read on work types</td>

          </tr>
        </tbody>
      </table>

1. On the Work Types tab, click **New**.
2. Enter a name and description.
    
    Use a name that indicates the kind of records that can be created from the work type. For example, Mortgage or Account Opening.
3. If necessary, select operating hours for the work type.
    
    If you don't select operating hours for a work type, the work type is considered to be always available.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Select operating hours without concurrent time slots. Only the concurrent time slots in the service territory member’s operating hours are available for selection during appointment scheduling.
4. Enter an estimated duration for the appointment, and a duration type in minutes or hours.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_warning.png)
    
    Warning Don’t specify more than 24 hours as the estimated duration.
5. If necessary, specify the time interval between appointment start times.
    
    For example, if you set the interval as 15 minutes, then appointments can be conducted every 15 minutes, such as 10:00 AM, 10:15 AM, and 10:30 AM, from the start of your work day. You can set a time interval from 5 through 720 minutes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you don’t specify a value for this field, Salesforce Scheduler considers the value specified for the Appointment Start Time Interval field in the default scheduling policy.
6. If necessary, select an appointment category.
    
    If you want the work type to be available for both drop-in and scheduled appointments, select an appointment category with both options selected.
7. If no appointment categories are available, then create an appointment category.
    
    1. Select **\+ New Appointment Category**.
    2. Enter a name.
        
        Enter a name that indicates the type of category. For example, Drop In or Scheduled.
    3. Select one or more category types, and then save your changes.
    
    |  |  |
    | --- | --- |
    | Drop In | For customers who visit the branch without a prior appointment. |
    | Regular | For customers who schedule an appointment before visiting the branch. |
    | Group | For creating a multiple-attendee service appointment. |
    
    The appointment category is also related to the service appointment record. When a participant is added to an active waitlist, the Appointment Category field of the associated service appointment record is updated to reflect the drop-in category.
    
    For scheduled appointments, the Appointment Category field of the service appointment record remains empty even if you created a category to support only the scheduled appointments.
    
    Starting with Summer ‘24, the Group category type appears in the appointment category layout by default. For existing instances, add the Group field in the appointment category layout under the Appointment Category section. For more information, see [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).
8. If necessary, specify meeting preparation and wrap-up time by specifying Block Time Before Appointment and Block Time After Appointment in minutes or hours.
    
    During appointment scheduling, the number of available time slots is adjusted to accommodate the before and after buffer times.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_warning.png)
    
    Warning Don’t specify more than 24 hours as buffer time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Enable the [Block Resource Availability setting](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_block_resource.htm&release=264.0.0&type=5 "Turn on Block Resource Availability to show the before and after appointment buffers on a service resource’s Salesforce calendar.") to reflect the before and after appointment buffers on the Salesforce calendar.
9. If necessary, enter Timeframe Start, Timeframe Start Unit, Timeframe End, and Timeframe End Unit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Timeframe Start and Timeframe End show time slots in a dynamic time frame based on when a user books an appointment. Salesforce Scheduler shows only time slots that start after the duration that’s set in Timeframe Start and end before the duration that’s set in Timeframe End. For example, you’ve set Timeframe Start to 2 days and Timeframe End to 5 days and a user schedules an appointment on Sep 13, 10:00 AM. Then, only time slots that start on or after Sep 15, 10:00 AM and end on or before Sep 18, 10:00 AM are shown.
10. If you want to use the work type for appointments with group appointment mode, enter the maximum number of attendees that can attend a group service appointment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Starting with Summer ‘24, the Attendee Limit field appears in the work type layout by default. For existing instances, add the Attendee Limit field in the work type layout under the Description section. For more information, see [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).
11. Save your changes.

After a work type is created, add skills requirements for the work type on the Skill Requirements related list. Associate the work type with a service territory on the Service Territory Work Types related list and an appointment topic on the Work Type Group Members related list.

#### See Also

- [Show Appointments with Before and After Buffer Time on Salesforce Calender](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_block_resource.htm&release=264.0.0&type=5 "Turn on Block Resource Availability to show the before and after appointment buffers on a service resource’s Salesforce calendar.")
- [Set Up Operating Hours in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_oh.htm&release=264.0.0&type=5 "Operating hours represent the time slots during which appointments can be scheduled. For example, if a bank allows mortgage appointments at a branch only Monday through Wednesday, from 8 AM to 2 PM, create operating hours for the mortgage work type that reflect this requirement.")