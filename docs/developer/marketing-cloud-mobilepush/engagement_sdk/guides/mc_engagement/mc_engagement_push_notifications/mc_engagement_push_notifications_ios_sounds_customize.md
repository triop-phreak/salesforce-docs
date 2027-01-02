---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a52521a4758d970521cc34bdf5a34996dd54f8c86d6e50d34c42bd8e8502f9
title: Specify a Custom Notification Sound
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_sounds_customize.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_sounds_customize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 142b2a7d30a60bc4a1627b50f8b0d6baaa557ba6cfc3ada0e9d8dd2aab209fbe
products:
  - Marketing Cloud Engagement
---
# Specify a Custom Notification Sound

Play a custom sound when push notifications arrive by including an audio file in your app bundle. The SDK looks for a file named `custom.caf` in your app's resources and plays it when a push message arrives. This feature lets you create a distinctive audio signal that helps users recognize notifications from your app.

1. Add a file named `custom.caf` to your project. The cloud push payload looks for a file named `custom.caf`.
   ![The project file explorer in Xcode, showing a file named custom.caf.](https://developer.salesforce.com/media/push-messaging/custom-sound-file-add-to-project.png)
2. Add the `custom.caf` audio file to the **Copy Bundle Resources** folder in Xcode for your app.
   ![The Build Phases tab in Xcode, showing the Copy Bundle Resources phase with the custom.caf file selected.](https://developer.salesforce.com/media/push-messaging/custom-sound-file_xcode-copy-build-phases.png)
3. To prevent Xcode from using cached files, perform a clean build folder in Xcode. In the **Product** menu, hold the Option key and select **Clean Build Folder**.
4. Enable the custom sound option on the MobilePush Administration page. You might need to work with a Marketing Cloud Engagement admin to enable this option.
   ![The MobilePush Administration page in the Marketing Cloud Engagement UI, showing the Custom Sound option enabled.](https://developer.salesforce.com/media/push-messaging/custom-sound-marketer-enable.png)
