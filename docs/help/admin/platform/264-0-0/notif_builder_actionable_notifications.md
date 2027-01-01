---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b5b37065641ab2d90c466168f8633e8fdfffa81f0e364af32be155aee9bb4cd
title: Add a Mobile Action Group for Actionable Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_actionable_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_actionable_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1f4db46243cefcfe36e54d19d3faa4a46b8b128569f92a4b43a4cc940d4c6d7
description: You can now add actions to custom notifications. These notifications appear on a user’s screen, depending on their settings, and can be used for a variety of actions, such as approving requests, following up on deals that might be at risk, or closing a case.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add a Mobile Action Group for Actionable Notifications

You can now add actions to custom notifications. These notifications appear on a user’s screen, depending on their settings, and can be used for a variety of actions, such as approving requests, following up on deals that might be at risk, or closing a case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21846e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21846e80 ">To create and edit mobile action groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21846e80 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21846e80 ">To view Apex classes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21846e80 ">View All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Notification Builder, and then select **Custom Notifications**.
2. Click on a custom notification.
3. Click on the **Mobile Action Groups** tab and create a new mobile action group, giving it a unique API name.
4. Click **New Action** to add up to three actions per mobile action group. For each action, add a name, API name, and select an action type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- You can create a mobile action group only if mobile is selected as a supported channel.
- You can have a total of two mobile action groups per custom notification, and each group can have a maximum of three actions.
- When sending a notification, you must specify which mobile action group to use. The action group configured here defines the available actions, but it won't appear in the notification unless you provide it in the send request.

![Actionable notification on an Android device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/notifications_android.png)

![Actionable notification on an iOS device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/notifications_ios.png)