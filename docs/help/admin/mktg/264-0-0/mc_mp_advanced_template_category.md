---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 530700c50d9349c0abba58a4767f73a70a49dd24a3ef115a3b16e16930485171
title: MobilePush Advanced Template Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_advanced_template_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_advanced_template_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16922743f32abcc0d2dd67dd2fe76cfb6769d014a4f6048009d1fe19ae52dec6
description: Advanced Template Category helps to send the carousel content in a push notification. By configuring ‌this category in your app settings, you enable iOS devices to process and display these messages effectively. This field specifies the category name, allowing the SDK to correctly handle the push message. Without this configuration, carousel content can't be delivered to iOS devices.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobilePush Advanced Template Category

Advanced Template Category helps to send the carousel content in a push notification. By configuring ‌this category in your app settings, you enable iOS devices to process and display these messages effectively. This field specifies the category name, allowing the SDK to correctly handle the push message. Without this configuration, carousel content can't be delivered to iOS devices.

Make sure to use the exact category name from your mobile app to leverage carousel features in your push notifications and enhance user engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note When using carousel messages on iOS, you must configure the appropriate application category. If this category isn't configured, push notifications containing rich carousel content may not be delivered to iOS devices.

1. In the app switcher, hover over your name and click **Setup**.
2. Search for MobilePush.
3. Click the Administration tab.
4. Select the app you want to edit.
5. Select Settings in the dropdown.
6. Under Optional Settings, enter a category in the Advanced Template Category field.
7. Click **Save**.

#### See Also

- [Send More Engaging Push Notifications](https://help.salesforce.com/s/articleView?id=release-notes.rn_marketing_engagement_advanced_push_notifications.htm&language=en_US)