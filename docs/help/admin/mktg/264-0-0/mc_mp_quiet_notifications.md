---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e00ef7ad5b4b06dde52593c8d4b140e1027c6e8aed649c8c6572b9c6d5b9476
title: Quiet Notifications in MobilePush
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_quiet_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_quiet_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d92991ad2049a003ba6e4863635fa8c102a8a1292a124677c2bb6ffeafd9549b
description: Quiet notifications for iOS 12 and later versions are enabled but not shown to the user as an alert. Instead, notifications go to the notification center without an alert, badge, or sound, and the user must swipe to see their notifications for an app. Users do not opt out, but notifications are delivered to the notification center to be viewed later. Users can determine their level of engagement for a specific app.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Quiet Notifications in MobilePush

Quiet notifications for iOS 12 and later versions are enabled but not shown to the user as an alert. Instead, notifications go to the notification center without an alert, badge, or sound, and the user must swipe to see their notifications for an app. Users do not opt out, but notifications are delivered to the notification center to be viewed later. Users can determine their level of engagement for a specific app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_important.png)

Important Quiet notifications and provisional push notifications are separate features. Provisional push is the permission: the app delivers notifications on iOS before the user grants full notification permission. Quiet push is the delivery experience: notifications appear in Notification Center with no banner, sound, or badge. Users with provisional authorization see quiet notifications. Users who opted in can also choose quiet delivery. To target users by permission in Journey Builder, see [Provisional Push Notifications in iOS](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_provisional_push_in_ios.htm&type=5&language=en_US).

![quiet notification example screenshot iOS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/mc_rn_august_2019_mp_quiet_notification2.png)

Key Facts

- App developers enable quiet notifications, and they not enabled in the Marketing Cloud Engagement or the SDK.
- Devices on SDK version 6.2.x or later can track quiet notification status.
- iOS 12 and later versions support quiet notifications.
- Android does not currently support quiet notifications.

## Send Quiet Notifications

When your app developer enables quiet notifications in MobilePush, app users on devices with iOS 12 or later can choose whether their notifications are delivered prominently or quietly. Users can make this selection when they download the app, in the notification center, or in the app settings.

Once quiet notifications are enabled, users can re-enable prominent notifications by navigating to settings. The QuietPushEnabled attribute allows you to identify those contacts whose devices have quiet push enabled. [Create a filtered list](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_filtered_list.htm&release=264.0.0&type=5 "A filtered list is a list of contacts who are filtered based on their demographic or interest data, such as ZIP code, income, products purchased, or birth date. In MobilePush for Marketing Cloud Engagement, you can use a filtered list to send push messages to a specific audience based on their demographics, such as age, gender, or interests.") and use QuietPushEnabled with the following filter criteria:

- is **True**: All contacts who have quiet push enabled.
- is **False**: All contacts who do not have quiet push enabled. Android devices are false.
- is **not null**: All contacts who have quiet push enabled or disabled.
- is **null**: All existing contacts in the system who have not made a registration call after this feature was implemented in August 2019. It is also null for all apps and devices that are not running on SDK 6.2.x versions or later.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Example Opt-in Scenarios">
        <caption>Example Opt-in Scenarios</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24874e113">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24874e116">Filter Criteria</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d24874e113 ">A new user downloads the app and selects to receive their notifications
              quietly. </td>

            <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d24874e116 ">
              <ul>
                <li>QuietPushEnabled = True</li>

                <li>Opt-in = True</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d24874e113 ">User later decides to deliver push notifications as normal, not quietly. </td>

            <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d24874e116 ">
              <ul>
                <li>QuietPushEnabled = False</li>

                <li>Opt-in = True</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d24874e113 ">User then decides to completely opt out of push notifications.</td>

            <td data-label="Filter Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d24874e116 ">
              <ul>
                <li>QuietPushEnabled = False</li>

                <li>Opt-in = False</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>