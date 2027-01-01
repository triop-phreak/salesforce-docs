---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 014fc782a2e6b5dc1725374d3f37dd4d5aea144dcd7d100f56fd82583c570b22
title: Create a Mobile Push Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mobile_campaign_push.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_push.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b62d867fbacc3d3e11d9d1eabea2f5556efe0b51f75aa4e1952b5ab2fe3f627
description: Create a Mobile Push campaign to send push notifications to your iOS and Android app users. For Android users, the campaigns support Firebase Cloud Messaging (FCM) and require an app integration with the Personalization Android SDK 1.3 and later. For iOS users, the campaigns support Apple Push Notification service (APNs) and Firebase Cloud Messaging (FCM), and require an app integration with Personalization iOS SDK 1.3 and later.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Mobile Push Campaign

Create a Mobile Push campaign to send push notifications to your iOS and Android app users. For Android users, the campaigns support Firebase Cloud Messaging (FCM) and require an app integration with the Personalization Android SDK 1.3 and later. For iOS users, the campaigns support Apple Push Notification service (APNs) and Firebase Cloud Messaging (FCM), and require an app integration with Personalization iOS SDK 1.3 and later.

- **[Create a Mobile Push Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_push_create.htm&release=264.0.0&type=5)**  
    Create a mobile push campaign to send push notifications to your iOS and Android app users.
- **[Complete Mobile Push Setup](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_push_setup.htm&release=264.0.0&type=5)**  
    Before you publish a Mobile Push campaign, you must generate and upload a certificate for Apple Push Notification service (APNs) or Firebase Cloud Messaging (FCM). If you enter credentials for both APNs and FCM, you must pick one when you add the app to a Mobile Push campaign. To prevent duplicate notifications, Personalization only sends to one platform.
- **[Add a Mobile Push Frequency](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_push_frequency.htm&release=264.0.0&type=5)**  
    To prevent spamming a mobile app user with excessive alerts from a Mobile Push campaign, you can limit the number of notifications a user can receive within a certain time frame.

#### See Also

- [_Developer Documentation_: Android Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/v1.3.0/push-notifications.html)
- [_Developer Documentation_: iOS Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.html)