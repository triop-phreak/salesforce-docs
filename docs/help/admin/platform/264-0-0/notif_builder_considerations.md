---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 727f9b63906c4f0bbdfce0722df23351a0776db7ac873274a9468d1d5ac23193
title: Considerations for Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80a9bf61eb5d9ba5870be165fc2773e3a9a0066cc1e2ac49187508a733207a92
description: Learn about the considerations for sending and viewing notifications, such as notification limits.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Considerations for Notifications

Learn about the considerations for sending and viewing notifications, such as notification limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44411e77">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e77 ">To view notification types:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e77 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e77 ">To create and edit notification types:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e77 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Sending Notifications

- You can create up to 500 custom notification types.
- Each notification can have up to 10,000 users as recipients after expanding any groups, queues, or teams. To have more recipients, you can add an action to the same process within Process Builder or to the same flow in Flow Builder.
- An org can execute up to 10,000 notification actions per hour. When you exceed this limit, no more notifications are sent in that hour, and all unsent notifications are lost. Notification actions resume in the next hour.
    
    For example, if your notification action processes are triggered 10,250 times between 4:00 and 4:59, Salesforce executes the first 10,000 of those actions. The remaining 250 notifications aren’t sent and are lost. Salesforce begins executing notification actions again at 5:00.
- When you send a custom notification from a process, the Target ID for the notification is the record that started the process. However, target records that don't have their own detail page (for example, a case comment, which appears only in a Case Comment related list) don't support direct navigation. Use Flow Builder to send the notification from a flow and specify either a different Target ID or Target Page Reference.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip For examples showing how to specify the target using JSON, see [pageReference](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_page_definitions.htm).
- The title and body fields of custom desktop and mobile notifications support plain text only.
- Desktop notification titles have a maximum of 120 characters, and notification bodies have a maximum of 320 characters. Longer notification bodies are truncated with an ellipsis (…).
- The content of custom mobile push notifications depends on the [Display full content push notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_full_content_enable.htm&type=5&language=en_US). If full content push notifications aren’t enabled, only the notification title is sent.
- When you disable a delivery channel for a standard or custom notification type, you pause the delivery of a notification. However, a notification is still created and stored whenever an existing notification type is triggered. If you enable a delivery channel for an existing notification type, the stored notifications become visible in the notification tray for that delivery channel.
- Mobile in-app notifications require the [Enable in-app notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm&type=5&language=en_US). Mobile push notifications depend on a user’s device-level and, if available, app-level push notification settings. Push notifications for the Salesforce mobile app require the [Enable push notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_enable.htm&type=5&language=en_US).
- If you created a custom notification type with a mobile delivery channel before Winter ’20, your notification is automatically delivered to the Salesforce mobile app. If you create a custom notification type with a mobile delivery channel in Winter ’20 or later, you must manually enable the Salesforce mobile app and any other supported apps in Notification Delivery Settings.

## Viewing Notifications

- Recipients can view notifications received within the last 30 days. Older notification records are automatically deleted.
    - On desktop, a user can view notifications from the last 30 days in their notification tray. The tray shows 50 notifications at a time, ordered by the most recent notifications. The user can scroll to view older notifications within the last 30 days.
    - In the Salesforce mobile app, a user can view notifications from the last 30 days in the app’s bell icon. The bell icon shows 20 notifications at a time, ordered by the most recent notifications. The user can swipe to view older notifications within the last 30 days.
- Each user’s notification tray holds a maximum of 10,000 notifications. If the notification tray exceeds 10,000 notifications, the user can’t receive new notifications. A user can’t manually delete notifications, so when the notification tray exceeds 7,500 notifications, a purge job truncates the tray to 5,000 notifications. This purge job runs up to one time per day. To avoid dropped notifications, we recommend that a user receives an average of fewer than 5,000 notifications per day.
- In the Salesforce mobile app:
    - A push notification for an individual notification type depends on a user’s app-level Push Notification Settings. If the mobile channel is enabled for a notification type, but a user disables push notifications for that type, the user doesn’t receive a push notification.
    - If you enable the mobile delivery channel for a notification type after you’ve disabled it, users’ Push Notification Settings for that type default to enabled.
- A desktop notification can be delivered in real time to up to 1,000 concurrently logged-in recipients. Additional concurrently logged-in recipients must refresh their Salesforce page to see their latest notifications. Recipients who aren't logged in see their notifications as expected upon login.
- Your org saves your most recent 1 million custom notifications for view in notification trays. Your org can save up to 1.2 million custom notifications, but it trims the amount to the most recent 1 million notifications when you reach the 1.2 million limit.
- A desktop notification’s timestamp matches the time zone of the recipient’s web browser. The timestamp doesn’t match the time zone setting of the recipient’s Salesforce user profile.

#### See Also

- [Considerations for Salesforce Mobile App Notifications](https://help.salesforce.com/s/articleView?id=xcloud.limits_mobile_sf1_notifications.htm&type=5&language=en_US)