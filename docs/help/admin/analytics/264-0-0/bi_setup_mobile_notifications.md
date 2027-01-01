---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14af0c806b11ddbe31418725ba3e63831d3e80456eef8ead0a5c4072d691a8d0
title: Enable CRM Analytics App Push Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_mobile_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_mobile_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df1aa0dcf63f3061a27831574d42625d582ef10eb222b6a204b231f7ba790cc2
description: Push notifications let your users know when their data conditions have been met. For example, push notifications let users know when a number goal was reached or when it dipped below a specified amount.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enable CRM Analytics App Push Notifications

Push notifications let your users know when their data conditions have been met. For example, push notifications let users know when a number goal was reached or when it dipped below a specified amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

To enable full content for notifications, follow these steps:

1. Install the latest Connected Apps package for CRM Analytics Mobile. For more information, see [Connected App for CRM Analytics on Mobile](https://help.salesforce.com/articleView?id=bi_setup_connected_app.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Even if you have a previous version of the Connected Apps package installed, you must install the latest version to get Push Notifications.
2. From Setup, enter Connected Apps in the Quick Find box, then select **Manage Connected Apps**.
3. Choose the Connected App you want to edit. If your org uses multiple Connected Apps, complete the steps for each one.
4. If you’re authorized to do so for your company, select **Display full content push notifications**.
5. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Advise users to enable push notifications by opening the device Settings, tapping Notifications, and allowing notifications for Analytics.

These types of notifications can appear to CRM Analytics app users.

- Push Notifications: Alerts that appear on a mobile device when a user has installed CRM Analytics and CRM Analytics for iOS but isn’t using it. These alerts can consist of text, icons, and sounds, depending on the device type. If an administrator enables push notifications for your organization, users can choose individually whether to receive push notifications on their devices.
- In-app Notifications: Alerts that keep users aware of relevant activity while they’re using the CRM Analytics app. By tapping ![Image showing the mobile notification icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_newnotificationicon.png), a user can view the 20 most recent notifications received within the last 90 days.
- Tracking Screen: Screen where you can see progress toward goals. When setting notifications on dashboard widgets, enable tracking to view charts on this screen.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

Notifications may include text about a certain metric and its current and threshold values. To ensure that sensitive information isn’t distributed through a third-party service without proper authorization, push notifications include minimal content unless you enable full content in push notifications.

For example, suppose an in-app notification reads: “‘Quota Remaining’ met conditions: Amount is 265K and is greater than 250K” By default, the equivalent push notification would be “Notification conditions met.” However, if you enabled full content in push notifications, this push notification would include the same (full) content as the in-app notification.