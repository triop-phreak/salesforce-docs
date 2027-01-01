---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e526a83baf2f47144446a4c5dad91a1b9029a8368d99bdc26d4e180151e375
title: Manage Notification Delivery Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_delivery_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_delivery_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf68b5077d6ed6f63ca2dc6797e0f6ed6ca7b20eab863dc3b7cb26191168439c
description: Modify where your notifications appear and which apps deliver your notifications.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Notification Delivery Settings

Modify where your notifications appear and which apps deliver your notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69591e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69591e79 ">To view notification delivery settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69591e79 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69591e79 ">To edit notification delivery settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69591e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

For desktop and mobile notifications, choose the delivery channels or mobile delivery apps. For Slack notifications, enable or disable Slack as a delivery channel. For custom notifications, you can edit the delivery channels for supported Salesforce-provided apps and apps installed from a managed package. For standard notifications, you can edit the delivery channels for supported Salesforce-provided apps only.

1. From Setup, in the Quick Find box, enter Notification Builder, and then select **Notification Delivery Settings**.
2. Select the notification type, and select **Edit** from the dropdown menu.
    
    Notification Delivery Settings shows you only the notification types available for your org.
3. Select the channels or applications for your notification type, and then save.
    
    For desktop or mobile notifications, if either desktop or mobile delivery is listed but unavailable, you can enable it from Custom Notifications in Setup.
    
    To modify the Slack app for a Slack notification, edit the notification from Custom Notifications in Setup.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Mobile in-app notifications require the [Enable in-app notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm&type=5&language=en_US). Mobile push notifications depend on a user’s device-level and, if available, app-level push notification settings. Push notifications for the Salesforce mobile app require the [Enable push notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm&type=5&language=en_US).

#### See Also

- [_Connect REST API Developer Guide_: Notification Settings Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_notification_settings_resources.htm)
- [_Metadata API Developer Guide_: NotificationTypeConfig](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_notificationtypeconfig.htm)