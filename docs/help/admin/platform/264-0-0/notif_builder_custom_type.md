---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acdaf766cabee577a45ffc71fb3b75ed18fb9b85ea19ee27226edaac266ef1e4
title: Create a Desktop or Mobile Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_custom_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f61857ce2e4f3063b12cca2ebc7f21973a97e0bb85091ed72509a1055bc37952
description: Define the custom notification’s details.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Desktop or Mobile Notification

Define the custom notification’s details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195790e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195790e82 ">To view notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195790e82 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195790e82 ">To create and edit notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195790e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Notification Builder, and then select **Custom Notifications**.
2. Click **New**, and then select **Salesforce Desktop or Mobile**.
3. Add your Custom Notification Name and API Name, and notification channels.
    
    | Channel | Description |
    | --- | --- |
    | Desktop | Sends a notification to the desktop notification tray. |
    | Mobile | Sends an in-app and push notification to enabled supported apps. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note
    
    - Mobile in-app notifications require the [Enable in-app notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm&type=5&language=en_US). Mobile push notifications depend on a user’s device-level and, if available, app-level push notification settings. Push notifications for the Salesforce mobile app require the [Enable push notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm&type=5&language=en_US)
    - If you created a custom notification type with a mobile delivery channel before Winter ’20, your notification is automatically delivered to the Salesforce mobile app. If you create a custom notification type with a mobile delivery channel in Winter ’20 or later, you must manually enable the Salesforce mobile app and any other supported apps in Notification Delivery Settings.
    
    .
4. Add a mobile action group if you want to create notifications that include embedded actions. For example, you can create a notification that allows users to approve requests directly from their lock screen.
5. Save your notification type.
6. If you enable the mobile channel, you must enable the supported apps for your notification type.
    1. From Setup, in the Quick Find box, enter Notification Builder, and then select **Notification Delivery Settings**.
    2. Select your custom notification type, and select **Edit** from the dropdown menu.
    3. Select the supported applications for your notification type, and save.