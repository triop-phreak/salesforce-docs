---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8a630dbe1a7f63f3451e0cd84415d927cf2fc061f0440c87fdafcc6afb3a893
title: Set Up Group Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_group_scheduling_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_group_scheduling_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 095da0aacbf808b57975e60921ee6796e17d562a5f05af8821b36133878efbbc
description: Give schedulers the ability to assign multiple attendees to one appointment.
products:
  - Health
release: "264"
---
# Set Up Group Scheduling

Give schedulers the ability to assign multiple attendees to one appointment.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118658e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118658e68 ">To manage page layouts and related lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118658e68 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118658e68 ">To use Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118658e68 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. Add fields to page layouts.
    1. From the management settings for the Work Type object, go to **Page Layouts**.
    2. Click on a layout’s row, and select **Edit**, or simply click the name of the layout.
    3. Add the Attendee Limit and Appointment Category fields by dragging them onto the layout.
    4. Save your work.
    5. Repeat these steps to add the Appointment Category filed to the Shift page layout.
    6. (Optional) Repeat these steps to add the Attendee Limit field to the Shift Work Topic page layout.
2. Add the Service Appointment Attendee related list to the Service Appointment page layout.
    1. From the management settings for the Service Appointment object, go to **Page Layouts**.
    2. Drag and drop the Service Appointment Attendee related list onto the Related Lists component.
    3. Save your work.
3. Create an appointment category for group appointments.
    1. From the App Launcher, find and select **Appointment Categories**.
    2. Select **New**.
    3. Enter a name and select the Group option.
    4. Save your work.
4. Specify the group appointment category for shift records.
    1. Create a shift record or select an existing shift record to modify.
    2. Select the group appointment category.
    3. Save your work.
5. Specify the appointment category and attendee limit for work type records.
    1. Create a work type record or select an existing work type record to modify.
    2. Enter an attendee limit.
    3. Select the group appointment category.
    4. Save your work.
6. (Optional) To override the work type attendee limit for group appointments, specify an attendee limit on Shift Work Topic records.
    1. From a shift record that supports group appointment, create or modify a record in the Shift Work Topic related list.
    2. Enter a value for the attendee limit. To override the work type attendee limit for group appointments, enter a higher limit in the shift work topic record.
    3. Save your work.
7. (Optional) To support scheduling multiple group appointments within the same time slot, enable concurrent group scheduling.
    1. From Setup, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
    2. Enable Group Service Appointments in the Concurrent Scheduling section.
8. (Optional) To support group appointment management for customer portal users in My Appointments, grant them access to the Service Appointment Attendee object and field-level security on the Status and Attendee Type fields.

#### See Also

- [Add the Intelligent Appointment Management Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_intelligent_appointment_management_component.htm&release=264.0.0&type=5 "Give schedulers the ability to schedule appointments from accounts, clinical service requests, or tasks. Select the features and fields to include in the appointment console.")
- [Considerations for Concurrent Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_considerations_concurrent.htm&language=en_US)
- [Considerations for Group Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_group_scheduling_considerations.htm&release=264.0.0&type=5 "Keep these considerations and limitaions in mind when working with Group Scheduling.")
- [Create an Appointment Category and Visit Types for Waitlist Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_create_appointment_category_and_visit_types.htm&release=264.0.0&type=5 "Follow these prerequisite steps to prepare your org for Waitlist Management.")
- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US)
- [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&language=en_US)
- [Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&language=en_US)