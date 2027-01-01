---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74d948cd045722d843ac37f481fce25a9a9422dd44a38d654235c780d8ebf714
title: Set Up Email for Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_email_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_email_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64c0597e1ca4b061168357d7527a935721c64cf674f8a17320efdba3653bf6eb
description: Complete these tasks to configure when and how Student Success Hub sends appointment-related emails to support staff and students.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Email for Appointments

Complete these tasks to configure when and how Student Success Hub sends appointment-related emails to support staff and students.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

Email notifications are automatically generated for attendees—staff and students—for appointments scheduled in advance. The notifications include an attached .ics calendar file, which is used for calendar updates. Out of the box, notifications are sent when an appointment is scheduled, rescheduled, or canceled.

- **[Set Up Appointment Notification Email Custom Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_email_appointments.htm&release=264.0.0&type=5)**  
    You can choose to turn off some or all of the default appointment notification emails.
- **[Set Up an Email ID for Appointment Emails](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_email_appointments.htm&release=264.0.0&type=5)**  
    By default, Appointment Emails are sent from whoever triggered the action—you, a support staff member, or a student. For example, if a student books an appointment in the Scheduling Wizard, the confirmation email is sent from the student’s email address. Likewise, if the support staff member books an appointment from the Appointment Manager, the confirmation email is sent from the support staff member’s email address. To create a consistent email experience, you can set up emails to send from a default From field.

## Set Up Appointment Notification Email Custom Settings

You can choose to turn off some or all of the default appointment notification emails.

From Setup, search for then select **Custom Settings**. Click **Manage** next to SSH Hierarchy Settings. Review the email-related custom settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:27%">
            <col style="width:73%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31209e108">Setting</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31209e111">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e108 ">
                <p style="margin-bottom:0;">Appointment Emails</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e111 ">
                <p>If selected:</p>
                <ul>
                  <li>Email notifications are sent, with the
                    specific types based on the value of the Appointment Email Opt
                    In setting.</li>

                  <li>Support staff get access to individually
                    manage their own Email Notification Settings in their
                    Availability Settings.</li>

                </ul>
                <p>If deselected:</p>
                <ul>
                  <li>Email notifications aren't sent and Email
                    Notification Settings are hidden from support staff.</li>

                </ul>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The email contents themselves can't be
                      customized. If you prefer to create and use your own custom email
                      templates, you can. Deselect Appointment Emails and use process
                      automation to send customized versions. The system-generated .ics
                      file is available only for Student Success Hub emails, not custom
                      emails. </div>
                  </div>
                </div>
              </td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e108 ">
                <p style="margin-bottom:0;">Appointment Email Opt In</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e111 ">
                <p>Applies only if the Appointment Emails setting is
                  selected. The integer value represents the combination of
                  appointment emails that an individual support staff member has
                  chosen to receive. <strong>Don't edit the
                    organization-level value.</strong> When individual support staff
                  members edit their Email Notification Settings, the appropriate
                  value is derived and saved automatically in their individual user
                  custom settings—you don't need to specify a value for each
                  individually.</p>
                <p>Valid values:</p>
                <ul>
                  <li>7 = All emails (confirmation, update,
                    and cancellation) </li>

                  <li>6 = Update and cancellation only </li>

                  <li>5 = Confirmation and cancellation only </li>

                  <li>4 = Cancellation only </li>

                  <li>3 = Confirmation and update only </li>

                  <li>2 = Update only </li>

                  <li>1 = Confirmation only </li>

                  <li>0 = No emails </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e108 ">Turn Off Email Attachments for
                Students</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e111 ">
                <p style="margin-bottom:0;">By default, Appointment emails for students
                  include attached .ics (calendar) files. You can turn off these
                  attachments.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e108 ">Disable Support Staff Email
                Attachments</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e111 ">
                <p>By default, Appointment emails for support staff
                  and the appointment organizer include attached .ics (calendar)
                  files. You can disable these attachments.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This setting overrides the Don't attach
                      ICS file for organizer setting.</div>
                  </div>
                </div>
              </td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e108 ">Email ID for Appointment Emails</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e111 ">
                <p style="margin-bottom:0;">This setting allows all Appointment emails to be
                  sent from a default From field. This value is not an email
                  address.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e108 ">Don’t Attach ICS File for Organizer</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31209e111 ">
                <p>By default, Appointment emails include an ICS file
                  for the appointment organizer. You can disable these
                  attachments.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Don’t use this setting if you’re using
                      the Disable Support Staff Email Attachments setting.</div>
                  </div>
                </div>
              </td>

            </tr>
          </tbody>
        </table>

## Set Up an Email ID for Appointment Emails

By default, Appointment Emails are sent from whoever triggered the action—you, a support staff member, or a student. For example, if a student books an appointment in the Scheduling Wizard, the confirmation email is sent from the student’s email address. Likewise, if the support staff member books an appointment from the Appointment Manager, the confirmation email is sent from the support staff member’s email address. To create a consistent email experience, you can set up emails to send from a default From field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note The Email ID for Appointment Emails works only for Appointment emails. For all other email communication, the running user is the sender. For example, if a support staff member sends the student an email directly, the From field is the support staff member’s email.

To set up your default Appointment email, complete these steps.

1. Create an org-wide email address.
    
    From Setup, go to the Organization-Wide Email Addresses page. Specify a display name and email address, and set access for your profiles. Make sure to give your System Administrator, support staff, and student profiles access.
2. Verify the email address.
    
    Open your email client and look for an email from Salesforce. Click the confirmation link to verify the address.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)
    
    Important You must verify the email address for this feature to work.
3. Get the ID associated with the email address.
    
    Use Workbench or Data Loader to look at the OrgWideEmailAddress object. Find the email you specified in the Address field and then copy the ID value associated with the email address.
    
    ![The email ID in the Data Loader extract.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_data_loader_email_id.png)
4. Update the SSH Hierarchy Settings.
    
    From Setup, go to the Custom Settings page and click **Manage** next to the SSH Hierarchy Settings. Enter the record ID from step 3 for the Email ID for Appointment Emails settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note To see SSH Hierarchy Settings, you need the Customize Application user permission. See [Create Custom Settings](https://help.salesforce.com/s/articleview?id=platform.cs_about.htm&type=5).