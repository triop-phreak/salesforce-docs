---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8faac646fa968a9f5624dbe2ec97b99f5c62bba3cb1da8e4164f79e21ca198b
title: Salesforce Mobile App Notification Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_enable_push_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_enable_push_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af5bd8fdfbf09753713f766e495dc1431c42d92b29ffda2360767d635399e588
description: Keep users up to speed on important events in Salesforce and engaged with their workflow with notifications.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Salesforce Mobile App Notification Types

Keep users up to speed on important events in Salesforce and engaged with their workflow with notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2039e86">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2039e86 ">To view notifications settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2039e86 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2039e86 ">To modify notifications settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2039e86 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Notification Types

You can choose to send these types of notifications to Salesforce mobile app users.

- In-app notification—Keep users aware of relevant activity while they’re using the Salesforce mobile app. The user taps ![Notification bell icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/s1_notification_bell_icon.png) to view the 20 most recent notifications received within the past 30 days.
    
    If Digital Experiences is enabled for your org, users see notifications from all the Experience Builder sites that they’re members of. To help users identify which site a notification came from, the site name is listed after the time-stamp.
- Push notification—An alert appears on the user’s mobile device when a user has installed the Salesforce mobile app for Android or iOS. These alerts can consist of text, icons, and sounds, depending on the device type. If you enable push notifications for your org, users can choose whether to receive push notifications on their device.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note To enable push notifications, you must also enable in-app notifications.
    
    The content of mobile push notifications can be displayed outside of the Salesforce mobile app, such as on a mobile device’s lock screen. Full content push notifications are enabled by default for the Salesforce mobile app, but you can [choose to display minimal content](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_full_content_enable.htm&release=264.0.0&type=5 "The content of mobile push notifications can be displayed outside of the Salesforce mobile app, such as on a mobile device’s lock screen. Full content push notifications are enabled by default for the Salesforce mobile app, but you can choose to display minimal content instead.") instead.

## Standard and Custom Notifications

You can send both standard notifications and custom notifications.

- Standard notifications—Available for use cases predefined by Salesforce, like reminding a user of an upcoming deadline or notifying a user when someone mentions them on Chatter.
- Custom notifications—Tailored to your own use cases. For example, you can alert an account owner if a new support case is logged while trying to close a deal. Or you can send a notification for a unique workflow built entirely with custom objects. [Create and send custom notifications](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom.htm&type=5&language=en_US) from Notification Builder in Setup.

The behavior of standard and custom notification types depends on the delivery settings for each type. You can [manage the delivery settings for your org’s notification types](https://help.salesforce.com/s/articleView?id=platform.notif_builder_delivery_settings.htm&type=5&language=en_US) from Notification Delivery Settings in Setup.

For a notification type to be delivered to the Salesforce mobile app, you must enable the mobile channel and the desired versions of the Salesforce mobile app. For most standard notification types, the mobile channel and the Salesforce mobile app are enabled by default. However, not all standard notification types are available for the Salesforce mobile app.

- **[Enable Salesforce Mobile App Notifications](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm&release=264.0.0&type=5)**  
    Allow all users in your organization to receive in-app and push notifications.
- **[Disable Full Content Push Notifications](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_full_content_enable.htm&release=264.0.0&type=5)**  
    The content of mobile push notifications can be displayed outside of the Salesforce mobile app, such as on a mobile device’s lock screen. Full content push notifications are enabled by default for the Salesforce mobile app, but you can choose to display minimal content instead.
- **[Considerations for Salesforce Mobile App Notifications](https://help.salesforce.com/s/articleView?id=xcloud.limits_mobile_sf1_notifications.htm&release=264.0.0&type=5)**  
    Before you begin sending notifications, learn about the considerations specific to in-app and push notifications.