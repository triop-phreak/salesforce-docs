---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1b5274398ca341e8dce80937087406923ede27716bf3289ab77eec677ea0287
title: Student Success Hub Custom Settings Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_reference_custom_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_custom_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6519083e3710ed40946aaaa045ad8edd5eca277c538d0a482ad26785d1d648a1
description: Review the SSH Hierarchy Settings and SSH Queuing Settings in Custom Settings.
products:
  - Nonprofit
  - Education
release: "264"
---
# Student Success Hub Custom Settings Reference

Review the SSH Hierarchy Settings and SSH Queuing Settings in Custom Settings.

- **[SSH Hierarchy Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_custom_settings.htm&release=264.0.0&type=5)**  
    These settings primarily control appointments and availability.
- **[SSH Queuing Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_custom_settings.htm&release=264.0.0&type=5)**  
    Review the settings that control queue management functionality in Student Success Hub orgs. These settings are licensed and configured for student users and Experience Cloud sites.

## SSH Hierarchy Settings

These settings primarily control appointments and availability.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note If you installed Student Success Hub before version 1.11, you might see additional fields that were previously used for specifying availability and have since been deprecated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:23.52941176470588%">
            <col style="width:58.82352941176471%">
            <col style="width:17.647058823529413%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e83">
                <p style="margin-bottom:0;">Field</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e88">
                <p style="margin-bottom:0;">Description</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e93">
                <p style="margin-bottom:0;">Can Support Staff Specify a Different
                  Individual Default Value?</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Advance Notice</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The default minimum number of hours that an
                  appointment can be scheduled before its start time.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Allow Mass Update in Alerts Related List</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Shows checkboxes and a Change Status button on
                  Alerts related lists on Student Record Cases so that support
                  staff can make updates to multiple Alert statuses at once.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Appointment Buffer (minutes)</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The default number of minutes between
                  back-to-back scheduled appointments. When a value is specified,
                  it becomes the default buffer for all support staff. However,
                  individual users can override the value and set their own buffer
                  in their Availability Settings. </p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;" id="ssh_reference_custom_settings_hierarchy__kix.26mjpcjhwxmb"><a name="ssh_reference_custom_settings_hierarchy__kix.26mjpcjhwxmb"><!-- --></a>Appointment Email Opt
                  In</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p>An integer representing the combination of
                  appointment emails that a support staff member has chosen to
                  receive (assuming the related field, Appointment Emails, is
                  enabled). <strong>Do not edit the
                    organization-level value.</strong> When individual support staff
                  members edit their Email Notification Settings, the appropriate
                  value is derived and saved automatically in the user's custom
                  settings—you don't need to specify a value for each
                  individually. </p>
                <p>Valid values:</p>
                <ul>
                  <li>7 = All emails (confirmation,
                    update, and cancellation) </li>
                  <li>6 = Update and cancellation only </li>
                  <li>5 = Confirmation and cancellation
                    only </li>
                  <li>4 = Cancellation only </li>
                  <li>3 = Confirmation and update only </li>
                  <li>2 = Update only </li>
                  <li>1 = Confirmation only </li>
                  <li>0 = No emails </li>
                </ul>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Appointment Emails</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Indicates whether Student Success Hub
                  appointment email notifications are sent to both support staff
                  and students. If enabled, also gives support staff access to
                  individually manage their own Email Notification Settings (see
                  the related field, Appointment Email Opt In). If disabled,
                  Student Success Hub doesn't send appointment email notifications
                  and Email Notification Settings are hidden from support
                  staff.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Appointment Length</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The default appointment length in minutes.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Appointment Locations</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Meeting locations. List multiple locations
                  separated by semicolons.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Chosen Full Name Field</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p>Display a student’s chosen name instead of
                  their legal name in the Student Snapshot on the Student Record
                  Case and in the Attendee Snapshot in the Appointment
                  Manager.</p>
                <p>Enter the API name of the field used for a
                  chosen name, such as <code>hed_Chosen_Full_Name__c</code> provided in EDA. If this
                  setting or the specified field is blank, Student Success Hub
                  displays the Name field from the Contact record. </p>
                <p style="margin-bottom:0;">To display the chosen name in other places,
                  customize the associated page layouts. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_student_snapshot.htm&amp;release=264.0.0&amp;type=5" title="Let support staff quickly see key details by configuring the Student Snapshot component on the Student Record Case page.">Set Up the Student Snapshot</a>.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Contact Photo File ID Field</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The API name of the field on the Contact
                  object that contains the LatestPublishedVersionId for the
                  Contact's photo.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Custom Appointment Length Opt-In</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">If the related custom setting, Enable Custom
                  Appointment Length, is enabled, indicates that a support staff
                  member has set custom Appointment lengths by Topic or Subtopic.
                  <strong>Do not edit the
                    organization-level value.</strong> When individual support staff
                  members opt in to set custom lengths, this setting is
                  automatically enabled in their user custom settings.
                </p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Customize Student Snapshot Fields</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Indicates whether the Student Snapshot can be
                  changed from its default configuration. If enabled, you can
                  customize which fields are displayed using an included custom
                  field set and the related custom setting, Student Snapshot
                  Headline Fields. If disabled, the Student Snapshot shows the
                  fields that come preconfigured with Student Success Hub.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;" id="ssh_reference_custom_settings_hierarchy___32jxbkf13d4"><a name="ssh_reference_custom_settings_hierarchy___32jxbkf13d4"><!-- --></a>Disable Enhanced Notes</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Indicates whether the Add Note actions are
                  visible in the Action menus when viewing a support Event in the
                  Appointment Manager. If you're using your own custom object to
                  manage support notes instead of using Salesforce Enhanced Notes,
                  select this setting to hide the Add Note actions and prevent
                  taking notes with Enhanced Notes. If not selected, support staff
                  can see the Add Note actions and use them to create Enhanced
                  Notes.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Disable Support Staff Email Attachments</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Indicates whether a .ics (calendar) file
                  should be attached to appointment emails to support staff.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Display Student ID in Event Subject</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">If the related custom setting, Student ID
                  Field, is enabled, this setting controls whether a student's
                  student ID displays in the Subject of an Event record in
                  Calendar appointments.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Email ID for Appointment Emails</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Indicates that appointment emails are sent
                  from a default From field. This value is not an email address.
                  See <a href="https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_email_appointments.htm&amp;release=264.0.0&amp;type=5" title="Complete these tasks to configure when and how Student Success Hub sends appointment-related emails to support staff and students.">Set Up Email for Appointments</a>.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Enable Custom Appointment Length</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Allows support staff to set their own custom
                  appointment lengths by topic or subtopic. This setting makes
                  visible the Custom Appointment Lengths option on their
                  Availability Settings page. If this setting is deselected, the
                  Appointment Length custom setting value is used.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">Group Availability Event Type</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">A type of Event and a type of Availability
                  that indicate availability for group appointments that students
                  can sign up for in a portal.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">No</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Location</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The entity, such as your institution, that the
                  custom setting applies to.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">Require Comments</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">Select this field to require comments when students schedule an appointment.</td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">No</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Scheduled Availability Event Type</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The type of Event used to indicate
                  availability for scheduled support appointments, such as <code>Scheduled</code>.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">Student Appointment Interval</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">The time period, in days, used to
                determine whether a student is served. A student who hasn't had an
                appointment during the interval is "not served." </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">No</td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Student ID Field</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p>The API name of the Contact field used for a
                  student ID. If specified, student ID values can display with
                  student names to uniquely identify students and can be searched
                  in certain student lookup fields. If blank, student ID values
                  don't display and can't be searched.</p>
                <p style="margin-bottom:0;">See the related custom setting, Display
                  Student ID in Event Subject.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Student Record Case Record Type</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The API name of the Case record type for
                  student records.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Student Snapshot Headline Fields</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">If the related custom setting, Customize
                  Student Snapshot Fields, is enabled, this setting indicates the
                  number of headline fields displayed in the Student Snapshot.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Support Event Record Type</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The API name of the Event record type that
                  identifies a support appointment.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Support Time Event Record Type</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The API name of the Event record type that
                  identifies the times a User is available for appointments to be
                  scheduled.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Turn Off Email Attachments for Students</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Indicates whether a .ics (calendar) file
                  should be attached to appointment emails to students.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Turn off Student Appointment Record Link</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">Indicates whether the appointment card in the
                  student portal includes a link to the Appointment record
                  page.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Walk-In Appointment Event Type</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The type of Event used to indicate a walk-in
                  appointment.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e83 ">
                <p style="margin-bottom:0;">Walk-In Availability Event Type</p>
              </td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e88 ">
                <p style="margin-bottom:0;">The type of Event used to indicate
                  availability for walk-in appointments. The value provided here
                  is used in the <strong class="uicontrol">New
                    Walk-In</strong> button in the Appointment Manager.</p>
              </td>
              <td data-label="Can Support Staff Specify a Different Individual Default Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e93 ">
                <p style="margin-bottom:0;">No</p>
              </td>
            </tr>
          </tbody>
        </table>

## SSH Queuing Settings

Review the settings that control queue management functionality in Student Success Hub orgs. These settings are licensed and configured for student users and Experience Cloud sites.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:29.411764705882355%">
            <col style="width:70.58823529411765%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e649">
                <p style="margin-bottom:0;">Field</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e655">
                <p style="margin-bottom:0;">Description</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Show Email for Check-In Notifications</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">Indicates whether the Email field appears on
                  the Queue Waiting Room self check-in page.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Show Phone for Check-In Notifications</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">Indicates whether the Phone field appears on
                  the Queue Waiting Room self-check-in page.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Show Student ID for Self Check-In</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">Indicates whether the Student ID field appears
                  on the Queue Waiting Room self check-in page.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Support Queue Case Record Type</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The API name of the Case record type that
                  identifies a Support Queue Case. The default record type is
                  <code>SupportQueue</code>.
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Support Queue Status - Abandoned Cases</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The status to use on a Support Queue Case to
                  represent that the attendee didn't show up when called or
                  notified. The default status is <code>Abandoned</code>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Support Queue Status - Fulfilled Cases</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;"> The status to use on a Support Queue Case to
                  represent that the attendee’s request was resolved. The default
                  status is <code>Fulfilled</code>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Support Queue Status - Queued Cases</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The status to use on a Support Queue Case to
                  represent that the attendee has been added to the queue and is
                  waiting to see someone. The default status is <code>Queued</code>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Support Queue Status - Ready Cases</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The status to use on a Support Queue Case to
                  represent that the attendee is ready to meet with someone. The
                  default status is <code>Ready</code>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Support Queue Status - Referred Cases</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The status to use on a Support Queue Case to
                  represent that the attendee showed up and an Appointment was
                  created. The default status is <code>Referred</code>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Waiting Room Description</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The API name of the field used to represent
                  the displayed description of the Queue Waiting Room. The default
                  value is <code>hed__Description__c</code>. The description appears under
                  the Waiting Room Display Name in the queueWelcomeBanner
                  component. </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Waiting Room Display Name</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The API name of the field used to represent
                  the display name of the waiting room. The default value is
                  <code>Name</code>. The
                  name appears at the top of the queueWelcomeBanner component.
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Waiting Room Object</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The name of the object used to represent
                  waiting rooms. The default value is <code>hed__Facility__c</code>.
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Waiting Room Resource Lookup Field</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The name of the field on the Waiting Room
                  Resource object that looks up to the waiting room object. The
                  default value is <code>WaitingRoom__c</code>. </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e649 ">
                <p style="margin-bottom:0;">Waiting Room Instructions</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e655 ">
                <p style="margin-bottom:0;">The API name of the field used to represent
                  the message that appears when waiting room self check-in is
                  successful. By default, the field is unspecified, so no
                  instructions appear. If specified, the instructions appear on
                  the final page of the check-in process, under the text
                  confirming successful check-in.</p>
              </td>

            </tr>
          </tbody>
        </table>