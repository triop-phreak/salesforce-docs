---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dda13a01873da04bd3cc441b54028d8aea03d693b5a872d652a2f3be685b9804
title: React Native Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_react_native.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_react_native.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ab22e4d2de2dddf0ce57ec21b923b20ab21e9341a5cdf5b123e2a00a2216460
products:
  - Marketing Cloud Engagement
---
# React Native Plugin

Use the [React Native plugin](https://github.com/salesforce-marketingcloud/react-native-marketingcloudsdk) to integrate the Salesforce Engagement SDK into your iOS and Android apps.

**important:** If you're integrating the React Native plugin for the first time, use the [React Native Unified Plugin](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/react-native/unified-react-native-setup.md).

If your `package.json` contains the unscoped `react-native-marketingcloudsdk` dependency, your app uses the Engagement-specific React Native plugin. If you're already on the Engagement-specific React Native plugin, use this section to update your configuration or troubleshoot issues.

**note:** The SDK supports the existing React Native plugin for Marketing Cloud Engagement. For the most seamless experience, [upgrade to the React Native unified plugin](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/react-native/upgrade-to-react-native-unified-plugin.md).

## Prerequisites

Before you install the React Native plugin in your app, upgrade the native MarketingCloudSdk to the latest supported version. If you use MarketingCloudSdk version 7, first upgrade to version 8, and then upgrade to version 9 or later. This sequence upgrade through version 8 preserve in-place migrations, such as schema and preference upgrades. You can upgrade to a specific plugin version by using [npm](https://www.npmjs.com/package/react-native-marketingcloudsdk) or [Yarn](https://yarnpkg.com/package/react-native-marketingcloudsdk).

The Engagement-specific React Native plugin has these baseline requirements:

| Component    | Minimum Requirement               | Recommendation                                                                                   |
| ------------ | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| React Native | 0.60 or later                     | For React Native 0.85.1 or later with the new architecture, use the React Native unified plugin. |
| iOS          | See SDK for iOS release notes     | Match the deployment target supported by the version of the SDK that you use.                    |
| Android      | See SDK for Android release notes | Match the minSdk or compileSdk supported by the version of the SDK that you use.                 |

## Installation

1. Import the SDK modules into your application.
   - For iOS apps, import both `SFMCSDK` and `MarketingCloudSDK` into `AppDelegate`.
   - For Android apps, import `SFMCSdk` into `MainApplication.java`.
2. Add the React Native plugin to your application using [npm](https://www.npmjs.com/package/react-native-marketingcloudsdk) or [Yarn](https://yarnpkg.com/package/react-native-marketingcloudsdk).

   Use this command to install the plugin by using `npm`:

   ```bash
   npm install react-native-marketingcloudsdk --save
   ```

   Alternatively, use this command to install the plugin by using `yarn`:

   ```bash
   yarn add react-native-marketingcloudsdk
   ```
