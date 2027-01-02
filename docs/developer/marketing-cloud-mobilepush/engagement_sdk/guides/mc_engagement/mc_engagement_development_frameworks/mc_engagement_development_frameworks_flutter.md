---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c8d02d81098eeceb74f8148e7eddafc1830a84100164ba0bc6fdbfbf5d7de0
title: Flutter Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_flutter.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_flutter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19235427602adc384266ca4e869c36d711e52adc0651a6f051c78239bb39ad77
products:
  - Marketing Cloud Engagement
---
# Flutter Plugin

Use the [Flutter Plugin](https://github.com/salesforce-marketingcloud/sdk-flutter-plugin) to integrate the Salesforce Engagement SDK into your Flutter applications.

**important:** If you're integrating the Flutter plugin for the first time, use the [Flutter Unified Plugin](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/flutter/flutter-setup.md), which works with both Marketing Cloud Engagement and Marketing Cloud Next.

If your `pubspec.yaml` contains the `sfmc` dependency, your app uses the Engagement-specific Flutter plugin. Use this section to update your configuration or troubleshoot issues. For the most seamless experience, [upgrade to the Flutter unified plugin](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/flutter/upgrade-to-flutter-unified-plugin.md).

To install the Flutter plugin, run this command to add the plugin to your application using [Pub](https://pub.dev/packages/sfmc).

```bash
flutter pub add sfmc
```
