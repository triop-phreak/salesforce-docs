---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d049dd6c6e6b72e5622fbd9d7b752454c25f23f6668b08954e54876b61f00e6d
title: Configure the External Client App’s Notification Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure_external_client_app_notification_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_notification_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22a82f7cfd74bc341a43554c94a5f499878d98a1b1cdcf22b06ab89104e23be7
description: With the notifications plugin for an external client app, you can subscribe the mobile app to custom notification types. Enable the notifications plugin, and subscribe the mobile app to notification types in External Client App Manager.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure the External Client App’s Notification Settings

With the notifications plugin for an external client app, you can subscribe the mobile app to custom notification types. Enable the notifications plugin, and subscribe the mobile app to notification types in External Client App Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37726e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37726e68 ">To configure the notifications plugin for external client apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37726e68 ">Create, edit, and delete External Client Apps</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that the custom notification types you want to subscribe to are enabled for the mobile delivery channel. You can use Notification Builder in Setup to configure a notification type for the mobile delivery channel. See [Manage Notification Delivery Settings](https://help.salesforce.com/s/articleView?id=platform.notif_builder_delivery_settings.htm&language=en_US).

1. In External Client App Manager, [create an external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&language=en_US).
2. [Enable the OAuth plugin](https://help.salesforce.com/s/articleView?id=xcloud.enable_oauth_plugin.htm&language=en_US) for the external client app. Enabling OAuth is required for sending notifications.
3. In the external client app’s settings, click **Notification Settings** to expand the section.
4. Select **Enable Notifications**.
5. In the list under Notification Subscriptions, subscribe to notification types by selecting the toggle next to the title of the notification type.
6. To send the notification type as a push notification on the mobile device, select **Send as a push notification**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note To send a notification type as a push notification, you must also configure the [push notification plugin](https://help.salesforce.com/s/articleView?id=xcloud.enable_push_notification_plugin.htm&release=264.0.0&type=5 "The push notification plugin for an external client app enables a mobile app’s push notifications for an Android or iOS device.").
7. After you subscribe to and configure the relevant notification types, click **Create**.