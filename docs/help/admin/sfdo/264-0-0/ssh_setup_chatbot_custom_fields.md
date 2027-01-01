---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 824f02cdde3a3a253699b7f9c3d6e0f78af4dc516eccd1078f8853986d8ba58f
title: Configure the Student Success Chatbot's Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_chatbot_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ba80e88b2c1f3374e23f5246e9d1c1a17d7fe6766805139f13394082ac6f1d9
description: Configure the chatbot's custom fields on the Contact and Activity objects.
products:
  - Nonprofit
  - Education
release: "264"
---
# Configure the Student Success Chatbot's Custom Fields

Configure the chatbot's custom fields on the Contact and Activity objects.

- **[Bot Messaging Custom Fields on Contact](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_custom_fields.htm&release=264.0.0&type=5)**  
    The Student Success Hub chatbot installs these custom fields on the Contact object. Students set values on these fields through conversations with the bot. Admins and support staff can also set some of the fields through the Student Success Hub app. Add these fields to the Contact page layout that you and your support staff use, and then assign the necessary permissions to users, including the bot.
- **[Create a Bot Messaging Quick Action](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_custom_fields.htm&release=264.0.0&type=5)**  
    When signing students up to the Student Success Chatbot, use a quick action to send them a text message that makes them aware of the chatbot's number. Sending the message also creates a relationship between the student's Contact record and the Messaging User record.
- **[Bot Messaging Custom Fields on Activity](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_custom_fields.htm&release=264.0.0&type=5)**  
    The Student Success chatbot installs these custom fields on the Activity object, and includes them on the default Task page layout. Set permissions for these fields by going to the profile or permission set and then updating the Object Settings for Tasks.
- **[Bot Messaging Custom Field Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_custom_fields.htm&release=264.0.0&type=5)**  
    Give yourself, your staff, and the Student Success chatbot user the necessary permissions for the chatbot's custom fields.

## Bot Messaging Custom Fields on Contact

The Student Success Hub chatbot installs these custom fields on the Contact object. Students set values on these fields through conversations with the bot. Admins and support staff can also set some of the fields through the Student Success Hub app. Add these fields to the Contact page layout that you and your support staff use, and then assign the necessary permissions to users, including the bot.

Bot Messaging Advanced Notice

The number of days before a Task is due for the student to receive a reminder. By using the bot, students can set the value as 1, 3, or 7 days. The default is 3 days. Administrators and support staff can also set this field in the Student Success Hub app on behalf of a student.

Bot Messaging Allowed

Indicates whether Bot Messaging Include Student and Bot Messaging Opt-In are both true and the student has not paused messaging. It's a formula field, and it controls outbound messages.

Bot Messaging End Pause

The last day of the messaging pause period. By using the bot, students can pause notifications for 3, 7, or 14 days.

Bot Messaging Include Date

The date when the last update was made to the Bot Messaging Include Student checkbox.

Bot Messaging Include Modified By

The last person who updated the Bot Messaging Include Student checkbox.

Bot Messaging Include Student

When selected, the student receives the initial opt-in message with the next scheduled flow. By default, this checkbox is deselected. Administrators, support staff, or automation can set this field.

Bot Messaging Opt-In

Indicates whether the student has opted to receive messages. Students opt-in by engaging with the bot. Administrators and support staff can also set this field in the Student Success Hub app on behalf of a student.

Bot Messaging Opt-In Date

The date when the last update was made to the Bot Messaging Opt-In field.

Bot Messaging Opt-In Modified By

The last person who updated the Bot Messaging Opt-In field.

To allow chatbot communication with a student:

1. In Student Success Hub, open a student's Contact record.
2. Select **Bot Messaging Include Student**.
3. Save your changes.

The next time that the scheduled Student Success Chatbot: Welcome flow runs, it will include the student. The student receives an SMS inviting them to manage their chatbot preferences, update their Success Plans, or reach out to a member of their success team if additional setup is required.

## Create a Bot Messaging Quick Action

When signing students up to the Student Success Chatbot, use a quick action to send them a text message that makes them aware of the chatbot's number. Sending the message also creates a relationship between the student's Contact record and the Messaging User record.

Right now, let's configure the Contact page layout with the quick action. You'll use the quick action later, to send the welcome email to the student.

1. From Setup, in Object Manager, click **Contact**.
2. Click **Page Layouts**, and then click the page layout assigned to your support staff. For example, click **Support Contact Layout**.
3. Drag **Sign up to Bot Messaging** from the Quick Actions palette and to the Salesforce Mobile and Lightning Experience Actions section of the page.
4. Select **Related Lists** in the palette and confirm or add the Messaging Users and Messaging Sessions related lists to the page.
    
    The Messaging Users related list shows you the connection between the Contact and the messaging platform. The Messaging Sessions related list shows the history of conversations. Messaging Session transcripts are populated after sessions end.
5. Save your changes.

## Bot Messaging Custom Fields on Activity

The Student Success chatbot installs these custom fields on the Activity object, and includes them on the default Task page layout. Set permissions for these fields by going to the profile or permission set and then updating the Object Settings for Tasks.

Bot Messaging Remind Date

The date when the bot sends a Task due reminder to the student. The value is based on the Task's Due Date and the student's reminder preference as indicated in the Bot Messaging Advanced Notice field, and is populated by a flow.

Bot Messaging Remind Today

A system field that indicates that the bot needs to send a Task Due reminder today.

## Bot Messaging Custom Field Permissions

Give yourself, your staff, and the Student Success chatbot user the necessary permissions for the chatbot's custom fields.

### Object Settings for Contacts

Your admin, support staff, and chatbot users need these permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34075e377">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34075e383">
                  <p style="margin-bottom:0;">Permission</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Advanced Notice</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Allowed</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging End Pause</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Include Date</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Include Modified By</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Include Student</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Opt-In</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Opt-In Date</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e377 ">
                  <p style="margin-bottom:0;">Bot Messaging Opt-In Modified By</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e383 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
            </tbody>
          </table>

### Object Settings for Tasks

Your admin, support staff, and chatbot users need these permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34075e553">
                  <p style="margin-bottom:0;">Field Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34075e559">
                  <p style="margin-bottom:0;">Permission</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e553 ">
                  <p style="margin-bottom:0;">Bot Messaging Remind Date</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e559 ">
                  <p style="margin-bottom:0;">Read and Edit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e553 ">
                  <p style="margin-bottom:0;">Bot Messaging Remind Today</p>
                </td>

                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d34075e559 ">
                  <p style="margin-bottom:0;">Read</p>
                </td>

              </tr>
            </tbody>
          </table>