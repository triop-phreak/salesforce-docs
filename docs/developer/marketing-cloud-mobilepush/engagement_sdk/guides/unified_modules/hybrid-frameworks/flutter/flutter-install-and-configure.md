---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 015bf21a58e901db8125511aac5b8ac9f48bc4e3945a76fbf1feeb1235123023
title: Install and Configure the Unified Flutter Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/flutter-install-and-configure.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-install-and-configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98d1d43db98e687609d9f9b61c22d0095c27661bddefedc9afad6b128fbe920e
products:
  - Marketing Cloud Engagement
---
# Install and Configure the Unified Flutter Plugin

Install and configure the unified Flutter plugin for your app.

## Install a Product Package

Install the product package that matches your implementation.

To use the plugin with Marketing Cloud Engagement, use `sfmc_marketingcloudsdk`:

```
flutter pub add sfmc_marketingcloudsdk
```

To use the plugin with Marketing Cloud Next, use `sfmc_mobileappmessaging`:

```
flutter pub add sfmc_mobileappmessaging
```

## Add Optional Feature Packages

Both `sfmc_marketingcloudsdk` and `sfmc_mobileappmessaging` depend on `sfmc_core`. When you install one of these packages, the system resolves `sfmc_core` automatically. Install optional feature packages only when your app requires them.

```
flutter pub add sfmc_push
flutter pub add sfmc_iam
```

The inbox setup depends on your plugin version.

### Inbox Package for Version 2

If your app uses inbox messages, install the inbox feature package.

```
flutter pub add sfmc_inbox
```

The inbox package also requires the native inbox feature configuration. See [Configure Flutter for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-android.md) and [Configure Flutter for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md). For the inbox APIs, see the [Inbox reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter-inbox.html).

### Inbox Package for Version 1

In version 1, the inbox APIs are part of `sfmc_marketingcloudsdk`. You don't install a separate inbox package.

## Initialize SDK Access in Flutter

Use each module's `requestSdk()` API to initialize the native SDK and access typed SDK operations. If you make a subsequent call to `requestSdk()`, the SDK doesn't perform any action.

### SDK Access Example for Version 2

```
import 'package:sfmc_core/sfmc_core.dart';
import 'package:sfmc_marketingcloudsdk/sfmc_marketingcloudsdk.dart';
import 'package:sfmc_inbox/sfmc_inbox.dart';

// Initialize core
await SFMCSdkModule.requestSdk();
await SFMCSdkModule.setProfileId('user-123');
await SFMCSdkModule.setAttribute('plan', 'pro');

await SFMCSdkModule.track(
  CustomEvent(name: 'purchase', attributes: {'amount': '49.99'}),
);

// Use the engagement product
await MarketingCloudSdk.requestSdk();

// Use the inbox feature
final inbox = await InboxModule.requestSdk();
final unread = await inbox.getUnreadMessages();
if (unread.isNotEmpty) {
  await inbox.markMessageRead(unread[0].id);
}
```

### SDK Access Example for Version 1

```
import 'package:sfmc_core/sfmc_core.dart';
import 'package:sfmc_marketingcloudsdk/sfmc_marketingcloudsdk.dart';

// Initialize core
await SFMCSdkModule.requestSdk();
await SFMCSdkModule.setProfileId('user-123');
await SFMCSdkModule.setAttribute('plan', 'pro');

await SFMCSdkModule.track(
  CustomEvent(name: 'purchase', attributes: {'amount': '49.99'}),
);

// Use the engagement product
await MarketingCloudSdk.requestSdk();
final unread = await MarketingCloudSdk.getUnreadMessages();
if (unread.isNotEmpty) {
  await MarketingCloudSdk.markMessageRead(unread[0].id!);
}
```

See each package's README for full API documentation with links to native SDK docs.

## Platform Configuration

After you install the base components, complete the platform-specific setup steps.

- [Configure Flutter for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-android.md)
- [Configure Flutter for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md)
