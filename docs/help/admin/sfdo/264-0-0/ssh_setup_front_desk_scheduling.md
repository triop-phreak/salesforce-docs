---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9329414444d678a64b0e857b68f466aa66e9e7b380fe8869a3e2a17deddef37f
title: Set Up Front-Desk Appointment Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_front_desk_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492cc1a7ee8ed85ac0b86becee209684f418200e760f33e28c910d76e087bcbd
description: Complete these tasks to get front-desk appointment scheduling up and running in your Student Success Hub org.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Front-Desk Appointment Scheduling

Complete these tasks to get front-desk appointment scheduling up and running in your Student Success Hub org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Learn About Front-Desk Appointment Scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5)**  
    Support staff aren't the only ones who schedule support appointments. Administrative assistants, front desk coordinators, part-time student employees—a whole host of people help support staff in creating appointments. Is a student standing at the front desk, foot tapping, ready to schedule? No worries. Front-desk staff can click a button to quickly create appointments for support staff and students using a dedicated form that helps them easily find the best day, time, and location to meet.
- **[Front-Desk Appointment Scheduling Release Information](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5)**  
    Front-desk appointment scheduling was released with Student Success Hub 2.53 (Summer '21).
- **[Set Object and Field Permissions for Front-Desk Appointment Scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5)**  
    Front-desk staff who schedule appointments for support staff need permissions to access the objects and fields used for appointments and availability. These permissions are different from the permissions that support staff need to create and manage their own appointments, however, so create a profile for your front-desk staff and assign it these minimum object and field permissions.
- **[Set Apex Class Access for Front-Desk Appointment Scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5)**  
    The component that front-desk staff use to schedule appointments relies on three Apex classes.
- **[Configure Sharing Settings for Front-Desk Appointment Scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5)**  
    Verify your default organization-wide sharing settings for the objects used by front-desk appointment scheduling: Appointment, Appointment Attendee, Appointment Location, Availability, Availability Location, Availability Topic, Case, Support Pool, and Topic.
- **[Add the Appointment Scheduler Highlights Panel to Lightning Page Layouts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5)**  
    Front-desk staff access their New Appointment form from a custom Lightning component built just for them. Add the component to any Lightning page where it will be useful. For example, add it to a custom Student Success Hub Home page created especially for front-desk staff. Or, add it to the student Contact record detail page, to the Appointments tab on Student Record Case pages, or to all three locations—whatever makes sense for your institution.
- **[Understand How Front-Desk Appointment Scheduling Works](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_front_desk_scheduling.htm&release=264.0.0&type=5)**  
    Front-desk staff creates appointments on the SSH Appointment Scheduler Highlights Panel to schedule appointments between a student and a support staff member, including members of a Support Pool. Although the form looks similar to the form that support staff use to schedule their own appointments, there are some differences.

## Learn About Front-Desk Appointment Scheduling

Support staff aren't the only ones who schedule support appointments. Administrative assistants, front desk coordinators, part-time student employees—a whole host of people help support staff in creating appointments. Is a student standing at the front desk, foot tapping, ready to schedule? No worries. Front-desk staff can click a button to quickly create appointments for support staff and students using a dedicated form that helps them easily find the best day, time, and location to meet.

Front-desk staff can schedule individual appointments between a student and a support staff member or a member of a Support Pool. They can't schedule group or walk-in appointments.

After an appointment is scheduled, support staff members can use the Appointment Manager to reschedule or cancel it, and students can reschedule or cancel it from the portal. Front-desk staff can't reschedule or cancel the appointments they create for others.

Front-desk appointment scheduling uses a custom Lightning component to access a New Appointment form that accommodates front-desk staff scheduling needs.

## Front-Desk Appointment Scheduling Release Information

Front-desk appointment scheduling was released with Student Success Hub 2.53 (Summer '21).

To get front-desk appointment scheduling up and running in your org, complete the tasks in this article.

Unless otherwise noted at the beginning of the task, all setup tasks are required regardless of the version of Student Success Hub that you originally installed. If you don't know which version you started with, see [Check Your Student Success Hub Version History](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5 "Stay informed about Salesforce.org product updates and release schedule.").

## Set Object and Field Permissions for Front-Desk Appointment Scheduling

Front-desk staff who schedule appointments for support staff need permissions to access the objects and fields used for appointments and availability. These permissions are different from the permissions that support staff need to create and manage their own appointments, however, so create a profile for your front-desk staff and assign it these minimum object and field permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Don't create the front-desk staff profile based on the support staff profile you're using. Instead, create it based on a Standard User profile. It's safer to start with a basic profile and add permissions than to start from a profile that has permissions you need to remove.

If you create a permission set instead of a profile, the same principle applies: Don't clone the support staff permission set that's included with Student Success Hub. Instead, create a new permission set and assign the minimal permissions that front-desk staff need to do their jobs.

Finally, we recommend that you assign the Student Success Hub app to the front-desk profile or permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15128e212">Object</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15128e215">Object Permissions</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15128e218">Field Permissions</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Account</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">Read (granted in the Standard User
                profile)</td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on Case Team Name</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Appointment</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read, Create, Edit</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Edit Access on all fields</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Appointment Attendee</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read, Create, Edit</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Edit Access on all fields</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Appointment Location</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on all fields</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Availability</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on Attendee Limit</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Availability Location</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on all fields</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Availability Topic</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on all fields</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Case</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">

              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Contact</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on Student ID, or whatever field
                  (if any) you're <a href="https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_app_basics.htm&amp;release=264.0.0&amp;type=5" title="Complete these tasks for basic configuration of your Student Success Hub app.">using for Student IDs</a>
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Event</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">

              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on Location, Name and Type</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Role Topic Setting</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">Support Pool</td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">Read</td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">Read Access on Case Team Name and
                Description (all fields except Photo URL and Account)</td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Task</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">&nbsp;</td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on Related To</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e212 ">
                <p style="margin-bottom:0;">Topic</p>
              </td>

              <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e215 ">
                <p style="margin-bottom:0;">Read</p>
              </td>

              <td data-label="Field Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d15128e218 ">
                <p style="margin-bottom:0;">Read Access on all fields</p>
              </td>

            </tr>
          </tbody>
        </table>

## Set Apex Class Access for Front-Desk Appointment Scheduling

The component that front-desk staff use to schedule appointments relies on three Apex classes.

Student Success Hub includes access to these Apex classes on the support staff profile. Here's how to add them to a front-desk staff profile—and to your System Administrator profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note If you're using a permission set instead of a profile, complete this task but search for and select **Permission Sets**, then click the Permission Set Label for your front-desk staff.

1. From Setup, search for and then select **Profiles**.
2. Click the Profile Name for your front-desk staff and then click **Apex Class Access**.
3. Click **Edit** and drag these classes to the Enabled Apex Classes list.
    
    - sfal.AppointmentSchedulerController
    - sfal.AppointmentSchedulerLookupResult
    - sfal.AppointmentSchedulerViewModel
    - sfal.FeatureGateController
4. Save your changes and repeat for the System Administrator profile.

## Configure Sharing Settings for Front-Desk Appointment Scheduling

Verify your default organization-wide sharing settings for the objects used by front-desk appointment scheduling: Appointment, Appointment Attendee, Appointment Location, Availability, Availability Location, Availability Topic, Case, Support Pool, and Topic.

See [Student Success Hub Sharing Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_sharing_settings.htm&release=264.0.0&type=5 "Review and edit the org-wide default sharing settings for the objects that Student Success Hub uses.").

## Add the Appointment Scheduler Highlights Panel to Lightning Page Layouts

Front-desk staff access their New Appointment form from a custom Lightning component built just for them. Add the component to any Lightning page where it will be useful. For example, add it to a custom Student Success Hub Home page created especially for front-desk staff. Or, add it to the student Contact record detail page, to the Appointments tab on Student Record Case pages, or to all three locations—whatever makes sense for your institution.

1. In the Student Success Hub app, go to the page where you want to add the component. For example, click the app navigation menu and select **Home** to go to the Student Success Hub Home page.
2. From the page header, click the gear icon and select **Edit Page**.
3. In the Lightning App Builder, from the Components pane, drag the SSH Appointment Scheduler Highlights Panel to the page canvas.
4. Save your changes and exit Lightning App Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Make sure to assign the page layout with the SSH Appointment Scheduler Highlights Panel to your front-desk staff profile so that front-desk staff can access it.

## Understand How Front-Desk Appointment Scheduling Works

Front-desk staff creates appointments on the SSH Appointment Scheduler Highlights Panel to schedule appointments between a student and a support staff member, including members of a Support Pool. Although the form looks similar to the form that support staff use to schedule their own appointments, there are some differences.

- Front-desk staff can select individual staff members or Support Pools with predefined case teams as attendees. When scheduling for an individual staff member, they create appointments regardless of the staff member's case team role on the student's success team. Front-desk staff can schedule a student to meet with any staff member who has defined availability to meet about any Topic or Subtopic. This gives front-desk staff more flexibility, especially when they need to schedule urgent appointments for students.
- Front-desk staff can search for and select student attendees by any searchable Contact field, including Name, Phone, Email, and Student ID (if configured).
- After selecting attendees and a Topic and Subtopic, front-desk staff can choose from dates, times, and locations that the selected staff member or Support Pool members have defined in their Availability Settings. The Date and Time selectors show only staff members' recurring Scheduled availability. They don't show Walk-In or Group availability, and front-desk staff can't create walk-in or group appointments.
- Front-desk staff can't create one-off appointments of a custom length like support staff members can using the New Appointment form that opens from the Appointment Manager. However, the New Appointment form that front-desk staff use recognizes and respects custom appointment lengths that the support staff member has defined in their Availability Settings.
- There's no Appointment Subject field on the New Appointment form for front-desk staff, but there is an optional Description field.
- When scheduling for a Support Pool, the Available Times panel shows all members of the Pool with availability for the selected Topic and Subtopic. When multiple members have availability, they're sorted alphabetically by last name: Adam Aaronson is always at the top of the list and Zelda Ziegler is always at the bottom. Remind staff to scroll the list so they don't overload Adam's schedule just because he's at the top of the list.
- The form only shows availability for staff members who have migrated their Availability Settings to use location-based availability.
- The staff member and student who are invited to the appointment both receive email notifications, just like they do when support staff and students schedule appointments themselves. They can reschedule or cancel the appointment, and change its location, but they can't change the Topic or Subtopic on the agenda.