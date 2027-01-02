---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 623a561713fc270dd8273ba9adfc813207fd6e9e83ad30d946b4b40a527cac16
title: Cordova Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_cordova.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77ff791a1d0f2db94758c016b7a21e554064e1951b1940e040e3388a8fb8e95c
products:
  - Marketing Cloud Engagement
---
# Cordova Plugin

Use the [Cordova Plugin](https://github.com/salesforce-marketingcloud/MC-Cordova-Plugin) to implement the Salesforce Engagement SDK for Android and iOS applications built using the Apache Cordova framework.

## Prerequisites

First, make sure that you have the latest version of Apache Cordova. See _Cordova Documentation_: [Installation](https://cordova.apache.org/docs/en/latest/guide/cli/installation.html).

Next, create and configure your Cordova app. See _Cordova Documentation_: [Creating an App](https://cordova.apache.org/docs/en/latest/guide/cli/index.html).

## Install the Cordova Plugin

To install the Cordova plugin in your development environment, complete these steps.

1. At the command line, run this command to add the plugin to your app.

   ```shell
   cordova plugin add cordova-plugin-marketingcloudsdk
   ```

2. To configure the plugin, the `config.xml` file for your app.

   ```xml
   <!-- Required -->
   <preference name="com.salesforce.marketingcloud.app_id"
        value="{Marketing Cloud Engagement application id}" />
   <preference name="com.salesforce.marketingcloud.access_token"
        value="{Marketing Cloud Engagement access token}" />
   <preference name="com.salesforce.marketingcloud.tenant_specific_endpoint"
        value="{URL retrieved from the Engagement Administration page}" />

   <!-- Required - Android Only -->
   <platform name="android">
   <preference name="com.salesforce.marketingcloud.notification_small_icon"
        value="ic_notification" />
   </platform>

   <!-- Optional -->
   <preference name="com.salesforce.marketingcloud.analytics" value="{true|false}" />
   <preference name="com.salesforce.marketingcloud.delay_registration_until_contact_key_is_set"
        value="{true|false}" />
   ```

3. Configure the Engagement SDK in your app.

   For Android apps, see [Configure the Cordova Plugin for Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova_android.md).

   For iOS apps, see [Configure the Cordova Plugin for iOS Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova_ios.md).

## See Also

- [Cordova Plugin API Reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_cordova_ref.md)
- [Cordova Documentation](https://cordova.apache.org/docs/en/latest/)
- _npm_: [cordova-plugin-marketingcloudsdk](https://www.npmjs.com/package/cordova-plugin-marketingcloudsdk)
