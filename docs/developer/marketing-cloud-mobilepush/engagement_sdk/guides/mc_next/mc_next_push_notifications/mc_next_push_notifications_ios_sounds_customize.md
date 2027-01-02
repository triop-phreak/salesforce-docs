---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c690d4b24e90349d318e09c966959529f27cff2b0d3ecb2c0b8ed8bddfc26e02
title: Specify a Custom Notification Sound for iOS Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_sounds_customize.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios_sounds_customize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c87d83898451f629d845cca2a34982d2276929c3cd17dc2bf50236720ad1a39
products:
  - Marketing Cloud Engagement
---
# Specify a Custom Notification Sound for iOS Push Notifications

This feature uses a sound included in your mobile app as a custom audio signal when a push message arrives on the mobile device.

1. Add a file named `custom.caf` to your project. The cloud push payload looks for a file named `custom.caf`.
   ![The project file explorer in Xcode, showing a file named custom.caf.](https://developer.salesforce.com/media/push-messaging/custom-sound-file-add-to-project.png)
2. Add the `custom.caf` audio file to the **Copy Bundle Resources** folder in Xcode for your app.
   ![The Build Phases tab in Xcode, showing the Copy Bundle Resources phase with the custom.caf file selected.](https://developer.salesforce.com/media/push-messaging/custom-sound-file_xcode-copy-build-phases.png)
3. To prevent Xcode from using cached files, perform a clean build of the folder in Xcode. In the **Product** menu, hold the Option key and select **Clean Build Folder**.
