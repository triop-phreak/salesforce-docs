---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00cb48fbfb36b6c3c91a1802560fd3265ad60eb3867ca2bb7623d95c051a3ae4
title: Create a Custom Notification Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_create_custom_notification_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_create_custom_notification_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab7b09f5131f7ded05ca66c97d4784ebba52639dd8ae967e2249498006e1ae75
description: Custom notification types define the text your users see when they get a notification of that type. They also create custom action elements in the Flow Builder to send the right notifications to Slack.
products:
  - Health
release: "264"
---
# Create a Custom Notification Type

Custom notification types define the text your users see when they get a notification of that type. They also create custom action elements in the Flow Builder to send the right notifications to Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d249641e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d249641e60 ">To create a custom notification type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d249641e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Notifications, and then select **Custom Notifications**.
2. Click **New**.
3. Select **Slack** and click **Next**.
4. Enter a name, API name, and description for the notification type.
5. Find and select the object the notification is about and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can’t create custom notifications for the Task object.
6. Find and select healthcloud\_\_caremgmt and click **Next**.
7. Design the UI for your custom notification. You can add a title, body, and up to three buttons.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip We recommend using merge fields to mention the name of the patient in either the title or body so that your care coordinators can easily identify who the notification is about. Learn more about merge fields in [Merge Fields in Slack Notifications](https://help.salesforce.com/s/articleView?id=platform.notif_builder_merge_fields.htm&type=5&language=en_US).
8. Click **Done**.

Use your custom notification type in a notification flow.