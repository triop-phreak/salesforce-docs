---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 682c59ce5685597889a1ed03c84e8aa442e7d6d3644277ae76d571c15fe8a9b8
title: How Opens Are Counted
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_opens.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_opens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ddf2dd9cfde57f139ef0cbbc6a6438d39b413670675f5ea34cc8e247915f66d
description: In MobilePush, Android and iOS open rates are counted differently based on the limitations of the two operating systems.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# How Opens Are Counted

In MobilePush, Android and iOS open rates are counted differently based on the limitations of the two operating systems.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note To record open events, configure the [iOS](https://developer.salesforce.com/docs/marketing/mobilepush/guide/enable-use-analytics-ios.html) and [Android](https://developer.salesforce.com/docs/marketing/mobilepush/guide/enable-use-analytics-android.html) MobilePush SDK with Analytics enabled.

Interactions counted as opens for iOS:

- User swipes the notification on the lock screen, which opens the app
- User taps the banner notification on an unlocked phone
- User taps the notification in the notification center

Interaction counted as an open for Android

- User taps the notification in the notification drawer