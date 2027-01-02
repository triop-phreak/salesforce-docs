---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d6723534b491631d0c2e359fd32bffaff9f708459ad9de89198eda132fe7e39
title: Silent Push Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_silent_push.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_silent_push.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bb09daf09da34cdbc4f6a821344274d0bdd90dfa9febc60ce0e812c96e1a45b
products:
  - Marketing Cloud Engagement
---
# Silent Push Notification

Silent push notifications are delivered without an alert message or sound, typically to trigger updates to the app UI or background operations. A silent push notification wakes your app from a "Suspended" or "Not Running" state to update content or run certain background tasks without notifying users.

To use silent push notifications to trigger background tasks, configure your app to receive notifications even when it’s in the background. To do so, navigate to the **Signing & Capabilities** pane on Xcode, and add the **Background Modes** capability to the main app target. Also ensure that you select the **Remote notifications** checkbox.

![](https://developer.salesforce.com/media/troubleshooting/silent_push_notification_setup.png)

To handle silent push notifications, implement the `application:didReceiveRemoteNotification:fetchCompletionHandler:` application delegate method. For more information, see Apple’s documentation on [Pushing background updates to your app](https://developer.apple.com/documentation/usernotifications/pushing-background-updates-to-your-app).
