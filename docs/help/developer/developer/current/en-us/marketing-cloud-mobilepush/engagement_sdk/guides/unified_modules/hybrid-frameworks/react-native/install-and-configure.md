---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e1a2539c22c38e05584138d93147b212a948022039e5613bb23b61efed9f5a8
title: Install and Configure the Unified React Native Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/install-and-configure.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/install-and-configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acede876d9d421d55cd091cc5e35ef1806e1490cf50526a15ee5ce8a3f7d019f
products:
  - Marketing Cloud Engagement
---
# Install and Configure the Unified React Native Plugin

Install and configure the React Native unified plugin for your app.

## Install a Product Package

Install the product package that matches your implementation.

To install Marketing Cloud Engagement, use `@sfmc/react-native-marketingcloudsdk`:

```
npm install @sfmc/react-native-marketingcloudsdk
```

```
yarn add @sfmc/react-native-marketingcloudsdk
```

To install Mobile App Messaging, use `@sfmc/react-native-mobileappmessaging`:

```
npm install @sfmc/react-native-mobileappmessaging
```

```
yarn add @sfmc/react-native-mobileappmessaging
```

## Add Optional Feature Packages

Both `marketingcloudsdk` and `mobileappmessaging` depend on `sfmc-core`. When you install one of these packages, the system installs `sfmc-core` automatically. Install optional feature packages only when your app requires them.

```
yarn add @sfmc/react-native-push @sfmc/react-native-iam
```

The inbox setup depends on your plugin version.

### Inbox Package for Version 2

If your app uses inbox messages, install the inbox feature package.

```
yarn add @sfmc/react-native-inbox
```

The inbox package also requires the native inbox feature configuration. See [Configure React Native for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-android.md) and [Configure React Native for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-ios.md). For the inbox APIs, see the [Inbox reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inbox.html).

### Inbox Package for Version 1

In version 1, the inbox APIs are part of `@sfmc/react-native-marketingcloudsdk`. You don't install a separate inbox package.

## Initialize SDK Access in React Native

Use each module's `requestSdk()` API to access typed SDK operations.

```
import { SFMCSdkModule } from '@sfmc/react-native-sfmc-core';

const coreSdk = await SFMCSdkModule.requestSdk();
```

## Platform Configuration

After base installation, complete platform setup:

- [Configure React Native for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-android.md)
- [Configure React Native for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-react-native-ios.md)
