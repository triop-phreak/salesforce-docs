---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47d11ad2c1292e102bedad74dd9845d11c1a88ba8079a9ee8616781a33b34b88
title: Send a Desktop or Mobile Notification From a Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_custom_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dd61b1e897c0e485ce1b7feba6836580650132c43e7885197d47802d8ff4a85
description: Add the Send Custom Notification action to a process, then add recipients and content.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Send a Desktop or Mobile Notification From a Process

Add the Send Custom Notification action to a process, then add recipients and content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47255e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47255e82 ">To view notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47255e82 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47255e82 ">To create and edit notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47255e82 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47255e82 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47255e82 ">
              <p>Manage Flow</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

- Before you begin, make sure that the custom notification type that you want to call from your process exists. If not, [create the notification type](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&release=264.0.0&type=5 "Define the custom notification’s details.").
- Before you can add an action to your process, you must define the process properties, configure the process trigger, and add process criteria. If you’re new to creating processes, learn more in [Process Builder help](https://help.salesforce.com/s/articleView?id=platform.process_create.htm&type=5&language=en_US).

After you create an action and select **Send Custom Notification** for the type, fill in the relevant fields to add the action to your process.

1. Enter an easily recognizable name for this action.
    
    The name appears on the canvas and helps you differentiate this action from others in your process. The name truncates to fit on the canvas.
2. Select a notification type.
3. Select a recipient category, and designate or find a recipient ID.
    - Current User — The user who initiated the record change, platform event, or process that triggered the process. This option is useful for confirmation notifications, such as a successful submission of a form.
    - Find User — The user who receives the notification each time this action is executed.
    - User Field from a Record — A user referenced via UserId on the record that initiated the process or on a related record.
    - Find Group — All users in the group that receives the notification each time this action is executed.
    - Find Queue — All users in the queue that receives the notification each time this action is executed.
    - Account Field from a Record — All users on the account team for an account referenced via AccountId on the record that initiated the process or on a related record. This option is available if you enabled account teams.
    - Opportunity Field from a Record — All users on the opportunity team for an opportunity referenced via OpportunityId on the record that initiated the process or a related record. This option is available if you enabled team selling.
    - Owner Field from a Record — An owner or queue referenced via OwnerId on the record that initiated the process or a related record. With this option, you can send a notification to all record owners, regardless of whether the owner is an individual owner or a queue.
4. Write a helpful notification title and body using text and merge fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The content of custom push notifications depends on the [Display full content push notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_full_content_enable.htm&type=5&language=en_US). If full content push notifications aren’t enabled, only the notification title is sent.
5. Save the action.