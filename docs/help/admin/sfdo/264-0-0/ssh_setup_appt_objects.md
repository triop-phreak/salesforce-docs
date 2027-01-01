---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99d48fd7ea02256fa934dde22c669c4fbfb971717b55c2105a54d478fabc1fd9
title: Set Up the Appointment Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_appt_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58177b591738f857de631cd2b932183816a1251fa9eb6ff3577a0c4ac6f3de85
description: Complete these tasks to get the appointment objects up and running in your Student Success Hub org.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up the Appointment Objects

Complete these tasks to get the appointment objects up and running in your Student Success Hub org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Learn About the Appointment Objects](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    The Appointment and Appointment Attendee objects are included with Student Success Hub higher ed orgs. Together with the Event object, they store data about the who, what, when, where, and why of appointments.
- **[Appointment Objects Release Information](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    The Appointment and Appointment Attendee objects were released with Student Success Hub 2.10. Support for scheduled group appointments was added in Student Success Hub 2.40. As long as you configure Appointments and Appointment Attendees as described in this setup article, scheduled group appointments will be available in your org.
- **[Set or Verify Object and Field Permissions for Appointments and Appointment Attendees](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    Learn about the required object and field permissions for the Appointment and Appointment Attendee objects.
- **[Configure Sharing Settings for Appointments and Appointment Attendees](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    Learn about the required sharing settings for appointments and appointment attendees.
- **[Verify and Customize the Appointment and Appointment Attendee Layouts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    Student Success Hub installs page layouts for Appointment and Appointment Attendee records in higher ed orgs. Review and customize these layouts as needed for your institution. For example, you might want to change the fields in the details panel, remove or add buttons, or add related lists.
- **[Create and Assign a Compact Layout for Appointments](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    The compact layout controls which fields appear in the highlights panel at the top of a record page and the fields a user sees when they hover over a lookup relationship field. Create an Appointment compact layout and configure it to show the fields you want.
- **[Configure Optional Appointment Functionality](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    Configure any or all of these features to enhance the way your support staff and students work with appointments. You can also set them up later, if desired.
- **[Considerations for Appointment Objects](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_objects.htm&release=264.0.0&type=5)**  
    Understand how the appointment objects work so that you can use them more effectively.

## Learn About the Appointment Objects

The Appointment and Appointment Attendee objects are included with Student Success Hub higher ed orgs. Together with the Event object, they store data about the who, what, when, where, and why of appointments.

For each support appointment, Student Success Hub creates:

- One Appointment record
- One Appointment Attendee record for the support staff member and one for each attendee who has a Student Record Case or a User record
- One Event record for the support staff member and one for each attendee who has a Student Record Case or a User record

The Event records store some appointment-related data that's essential for representing appointments on support staff members' Calendars and for calendar sync integrations.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

Important To use the appointment objects, your students must have either a Customer Community Plus or Customer Community Plus Login user license. Otherwise, support staff members can't schedule appointments for students, and students can't schedule or manage appointments in the portal.

Some configuration of the Appointment and Appointment Attendee objects is required.

## Appointment Objects Release Information

The Appointment and Appointment Attendee objects were released with Student Success Hub 2.10. Support for scheduled group appointments was added in Student Success Hub 2.40. As long as you configure Appointments and Appointment Attendees as described in this setup article, scheduled group appointments will be available in your org.

To get appointments up and running in your org, complete the tasks in this article.

Unless otherwise noted at the beginning of the task, all setup tasks are required regardless of the version of Student Success Hub that you originally installed. If you don't know which version you started with, see [Keep Student Success Hub Up-to-Date](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5 "Stay informed about Salesforce.org product updates and release schedule.").

## Set or Verify Object and Field Permissions for Appointments and Appointment Attendees

Learn about the required object and field permissions for the Appointment and Appointment Attendee objects.

See [Configure Higher Ed Support Staff Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_staff_hed_configure.htm&release=264.0.0&type=5 "Give higher ed support staff the object and field permissions they need to work in Student Success Hub.") and [Configure Student Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_perms_student_hed_configure.htm&release=264.0.0&type=5 "Give students the object and field permissions they need to use Student Success Hub from the portal.").

## Configure Sharing Settings for Appointments and Appointment Attendees

Learn about the required sharing settings for appointments and appointment attendees.

See [Student Success Hub Sharing Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_sharing_settings.htm&release=264.0.0&type=5 "Review and edit the org-wide default sharing settings for the objects that Student Success Hub uses.").

## Verify and Customize the Appointment and Appointment Attendee Layouts

Student Success Hub installs page layouts for Appointment and Appointment Attendee records in higher ed orgs. Review and customize these layouts as needed for your institution. For example, you might want to change the fields in the details panel, remove or add buttons, or add related lists.

1. From Setup, in Object Manager, click the object for the layout you want to edit.
2. Click **Page Layouts**, and then click the page layout name.
3. Edit the layout and save your changes.

For more information, see [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/articleview?id=customize_layoutcustomize_pd.htm&type=5).

## Create and Assign a Compact Layout for Appointments

The compact layout controls which fields appear in the highlights panel at the top of a record page and the fields a user sees when they hover over a lookup relationship field. Create an Appointment compact layout and configure it to show the fields you want.

1. From Setup, in Object Manager, click **Appointment**.
2. On the Compact Layouts page, click **New**.
3. For the label, enter Appointment Compact Layout.
4. For the API name, enter Appointment\_Compact\_Layout.
5. Add these fields to the Selected Fields list: Appointment Subject, Type, Topic, and Subtopic.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note If desired, add other fields. The highlights panel shows the first Selected Field in the panel header, and the next six fields within the panel itself. Additional fields specified in the compact layout may not fit in the highlights panel.
6. Save your changes.
7. Click **Compact Layout Assignment**, then click **Edit Assignment**.
8. Set the Primary Compact Layout to Appointment Compact Layout. By default, all record types are set to Inherit from Primary, so they will inherit from the updated primary compact layout after you save.
9. Save your changes.

## Configure Optional Appointment Functionality

Configure any or all of these features to enhance the way your support staff and students work with appointments. You can also set them up later, if desired.

- [Set Up Appointment Layouts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5 "Complete these tasks to make it easier for support staff to create appointments and see the data they need on Appointment records.") (recommended)
- [Set Up Cases for Appointments and Student Tasks](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_cases_appointments_tasks.htm&release=264.0.0&type=5 "Complete these tasks to make it easier for support staff to work with Student Record Cases in Student Success Hub.")
- Display the Appointment Actions menu in the student portal. See [Student Portal Components](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_portal_components.htm&release=264.0.0&type=5 "Learn about the custom Lightning components you can use in a Student Success Hub student portal.").
- [Set Up Virtual Appointments](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_virtual.htm&release=264.0.0&type=5 "Allow your staff to conduct virtual support appointments in your Student Success Hub org.")

## Considerations for Appointment Objects

Understand how the appointment objects work so that you can use them more effectively.

- Don't let your support staff create or edit appointments from the Calendar. By default, Student Success Hub prevents support staff from editing Events that have an associated Appointment record. Tell support staff to create and edit appointments only from the Appointment Manager or the Appointments tab on the Student Record Case.
- By default, there's no Cancel button on the Appointment record page. To cancel an appointment, do any of the following.
    
    - Use the Appointment Manager.
    - Edit the Status field on the support staff member's Appointment Attendee record.
    - Add a custom action to the Appointment page layout. See [Set Up Appointment Layouts](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5 "Complete these tasks to make it easier for support staff to create appointments and see the data they need on Appointment records.").
- Comments captured from support staff and students when appointments are canceled are stored on the Appointment Attendee object in the Status Comments field. Cancellation comments are included in cancellation emails.
- To use the Add Comments button in the portal, students must have Read and Edit access to the Comments field on the Appointment Attendee object. Otherwise, the Add Comments button doesn't display.
- To see comments from a student in the Appointment Manager, support staff need Read access to the Comments field on the Appointment Attendee object. Otherwise, the field is blank.
- Some data is mapped from Appointment and Appointment Attendee records to the Event record for calendar sync integrations as shown in the following table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note This table doesn't list all of the Appointment and Appointment Attendee fields. It lists only the main fields that are mapped to the Event record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:32.25806451612903%">
            <col style="width:32.25806451612903%">
            <col style="width:3.225806451612903%">
            <col style="width:32.25806451612903%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16410e574">
                <p style="margin-bottom:0;">Appointment Fields</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16410e580">
                <p style="margin-bottom:0;">Appointment Attendee Fields</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16410e586">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16410e588">
                <p style="margin-bottom:0;">Event Fields</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Appointment Subject<sup>1</sup>
                </p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">Subject<sup>1</sup>
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Created By</p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">Created By</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Description<sup>2</sup>
                </p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">Description<sup>2</sup>
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">End</p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">End</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Last Modified By</p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">Last Modified By</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Location</p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">Location</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Owner<sup>3</sup>
                </p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">
                <p style="margin-bottom:0;">Attendee<sup>3</sup>
                </p>
              </td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">Assigned To<sup>3</sup>
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Start</p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <p style="margin-bottom:0;">Start</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Subtopic<sup>1,
                    4</sup>
                </p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">
                <p style="margin-bottom:0;">Topic<sup>1, 4</sup>
                </p>
              </td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="Appointment Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e574 ">&nbsp;</td>

              <td data-label="Appointment Attendee Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e580 ">
                <p style="margin-bottom:0;">Appointment Attendee</p>
              </td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e586 ">&nbsp;</td>

              <td data-label="Event Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d16410e588 ">
                <ul>
                  <li>
                    <p>Related To</p>
                  </li>

                  <li>
                    <p>Event Record Type</p>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

**Notes:**

1. For individual appointments, the Subject on the support staff-owned Event record includes the student's name, Student ID (if enabled), and the Appointment Subject. For group appointments, it includes Multiple Attendees (_n_) and the Appointment Subject. If the Appointment Subject isn't specified, Student Success Hub uses the Topic and Subtopic.
2. For individual appointments, the Description on the support staff-owned Event record includes the Appointment description, a student's comments, and a link to the Student Record Case. For group appointments, it only includes the Appointment description.
3. The Owner field on the Appointment object points to the support staff member's User ID. The Attendee field on the Appointment Attendee records and the Assigned To field on the Event records are set to the attendee's User ID (which can either be a support staff member or a student).
4. Topics and Subtopics are sourced from the Topic object.