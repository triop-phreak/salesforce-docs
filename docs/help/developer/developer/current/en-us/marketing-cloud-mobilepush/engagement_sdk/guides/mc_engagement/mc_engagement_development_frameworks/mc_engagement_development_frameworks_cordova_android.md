---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccb6803e6edf45eee468a66ad315c7a123908c9a978aee62355735eb289ff5d4
title: Configure the Cordova Plugin for Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_cordova_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a58f6d933ed072a96b108c68bba6c7fc56fbdd19304052aaf5aa70266f018ca0
products:
  - Marketing Cloud Engagement
---
# Configure the Cordova Plugin for Android Apps

After you install and configure the Cordova plugin, configure it to enable push support for the Android platform.

## Prerequisites

Before you configure the Cordova plugin for Android apps, make sure that the plugin is installed and configured for your app. See [Marketing Cloud Cordova Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova.md).

## Configure the Plugin

To enable push support for the Android platform, provide your Firebase Cloud Messaging (FCM) credentials by including the `google-services.json` file in your `config.xml` file.

1. Download the `google-services.json` file for your app from the [Firebase console](https://console.firebase.google.com/).
2. Place the `google-services.json` file in your project’s root folder.
3. In the `config.xml` file for your app, add this code to the `Android` element.

   ```xml
   <platform name="android">
     <resource-file src="google-services.json" target="app/google-services.json" />
   </platform>
   ```

## See Also

- [Configure the Cordova Plugin for iOS Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova_ios.md)
