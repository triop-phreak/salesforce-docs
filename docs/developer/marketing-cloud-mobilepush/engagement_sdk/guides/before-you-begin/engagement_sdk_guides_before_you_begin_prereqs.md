---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9699f006ca583ccc56a00a12ecb901aa1d2d906a2e9a0d9d48ffc1921b1d6e90
title: Prerequisites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/before-you-begin/engagement_sdk_guides_before_you_begin_prereqs.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guides_before_you_begin_prereqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 143f30f322fbcecade06d96735261269982e2108aec3c75522f131acc13e894c
products:
  - Marketing Cloud Engagement
---
# Prerequisites

Before you configure your Marketing Cloud environment to send push notifications, set up the push notification services and download the required authentication and configuration files.

## Configure Apple Push Notification Service for iOS

If you plan to send push notifications to iOS devices, configure Apple Push Notification service (APNs) and create a `.p8` key. For information about creating a `.p8` key, see _Apple Developer Documentation_: [Create a private key to access a service](https://developer.apple.com/help/account/keys/create-a-private-key/).

Store your key in a private and secure location. The key isn’t saved in your Apple Developer account, so you can’t download it again if you lose it.

It isn’t necessary to generate separate `.p8` keys for your production and sandbox environments. Apple uses the same key to send notifications to apps, regardless of the environment.

## Configure Google Firebase for Android

If you plan to send push notifications to Android devices, configure Google Firebase for your app and download a configuration file. For information about obtaining a configuration file, see _Firebase Documentation_: [Add Firebase to your Android project](https://firebase.google.com/docs/android/setup).
