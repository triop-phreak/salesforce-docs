---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ee0b5b574e7ec9b5757fa3fecb1a507a7886b2ab294ef0d0d0e7fcb394edad
title: Send Surveys to Digital Engagement Channels by Using a Flow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_send_survey_messaging_notification_flow_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_send_survey_messaging_notification_flow_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 310a980f605a4e7fc696efa25caa4600fe5c86d2ac8cd319e894c6e6b7d8e68b
description: Send survey invitations to a customer’s preferred digital engagement channel, such as SMS, WhatsApp, or Facebook, by using the Messaging Notification Flow action.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Send Surveys to Digital Engagement Channels by Using a Flow Action

Send survey invitations to a customer’s preferred digital engagement channel, such as SMS, WhatsApp, or Facebook, by using the Messaging Notification Flow action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14854e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e73 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e73 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you use the Messaging Notification Flow action, create the required messaging channels and messaging templates.

Create a flow and add the required elements including the Messaging Notification action.

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Click **New Flow**.
3. Select the type of flow, and click **Create**.
4. To add an action element, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/flows_add_element_icon.png), and then under Interaction, select **Action**.
5. Enter Messaging Notification as the action.
6. Enter a label for the action.
7. Enter an API name for the action.
8. If needed, enter a description for the action.
9. Enter the developer name of the messaging channel that you want to send the survey invitation to.
10. Enter the developer name of the messaging template that you created for sending the survey invitation.
11. Turn on Survey Developer Name, and enter the developer name of an active survey.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note A survey invitation is sent only when you enter the developer name of an active survey.
12. Enter the other required values for the messaging channel.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14854e219">Messaging Channel</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14854e222">Required Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Messaging Channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e219 ">Facebook</td>

                <td data-label="Required Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e222 ">
                  <p>Recipient Record ID: Enter the ID of the survey recipient’s messaging end user
                    record.</p>
                  <p style="margin-bottom:0;">If the messaging end user has an associated contact and an associated
                    account, the associated contact is considered as the survey participant.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Messaging Channel" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d14854e219 ">SMS</td>

                <td data-label="Required Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e222 ">
                  <p>Recipient Phone Number: Enter the phone number of the survey recipient. This field
                    is mandatory.</p>
                  <p style="margin-bottom:0;">The recipient phone number is optional if the recipient record ID is a
                    messaging end user ID.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e222 ">Recipient Record ID: Enter the ID of a record related to the survey recipient, such
                  as a contact ID or a person account ID.</td>

              </tr>
              <tr class="">
                <td data-label="Messaging Channel" class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e219 ">WhatsApp</td>

                <td data-label="Required Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d14854e222 ">
                  <p>Recipient Record ID: Enter the ID of the survey recipient’s messaging end user
                    record.</p>
                  <p style="margin-bottom:0;">If the messaging end user has an associated contact and an associated
                    account, the associated contact is considered as the survey participant.</p>
                </td>

              </tr>
            </tbody>
          </table>
13. Click **Done**.
14. Save and activate the flow.

An unauthenticated survey invitation link is sent to the recipient via the specified messaging channel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note The survey invitation link is sent to messaging end users on Facebook and Whatsapp only if they have opted-in to receive messages.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

A retail company wants to send a customer satisfaction survey to their customers each time the customers order a product. The company’s Salesforce admin creates a Record-Triggered Flow with the condition that the flow is triggered each time an order record is created. The admin then adds the Messaging Notification action, enters the details of the WhatsApp messaging channel, and saves and activates the flow.

A survey invitation is sent to the customer’s WhatsApp as soon as they order a product. The recipient record ID is the survey recipient’s messaging end user record ID that’s associated with the contact ID of the order record.