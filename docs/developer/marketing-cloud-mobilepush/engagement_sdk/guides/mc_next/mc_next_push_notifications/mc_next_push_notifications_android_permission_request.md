---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80fcc2bb5cfc587a55003366fa68bd58dee29e591a12ad16fff08ff9d4438e53
title: Request Runtime Notification Permission on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_android_permission_request.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_android_permission_request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 274240c142c4877a175cb02bf62249bb5e7d78659ae175bc6b0e2e118faa5ac2
products:
  - Marketing Cloud Engagement
---
# Request Runtime Notification Permission on Android

Android 13 and later require a specific runtime permission to display notifications. Your app can’t display notifications until the user grants this permission. For more information, see Request runtime permissions on the Android Developers website.

To notify the SDK that the user accepted the request to display notifications, use this code.

```java
PushFeature.requestSdk { pushFeature ->
    pushFeature.getPushMessageManager().enablePush()
}
```
