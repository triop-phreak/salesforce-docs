---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08cca5a63f7095dc3b9277a50c0587734d8e4eb70f84a5aa97438343466375cc
title: Request Runtime Notification Permission on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android_permission_request.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_permission_request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 758dbfed78bbedb0c323c372037fb294ec28639d850ea59fd7addddfb3bc4660
products:
  - Marketing Cloud Engagement
---
# Request Runtime Notification Permission on Android

Android 13 and later require a runtime permission to display notifications. This change impacts all applications that run on Android 13 or later. Your app can’t display notifications until the user grants this permission. For more information, see _Android Developers_: [Request runtime permissions](https://developer.android.com/training/permissions/requesting).

After the user accepts the request to display notifications, notify the SDK by using this code.

```js
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    it.pushMessageManager.enablePush()
  }
}
```
