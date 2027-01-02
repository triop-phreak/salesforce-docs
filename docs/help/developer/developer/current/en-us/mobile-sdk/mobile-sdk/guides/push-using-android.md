---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 672c6fe416b88142e3a535ab9e843de2130a24d68ea9a0eb47b083846c597d3c
title: Using Push Notifications in Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-using-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-using-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d3a07f2b4932c70de06ea4c65fd8e43e799f8afec1cca7f20c142ac1cb7a8b0
products:
  - Mobile App
---
# Using Push Notifications in Android

Salesforce sends push notifications to Android apps through the Firebase Cloud Messaging (FCM) framework. See [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging/) for an overview of this framework.

When developing an Android app that supports push notifications, remember these key points:

- You must
  - be signed in to a Google account.
  - have access to Firebase.
- To test FCM push services, we recommend using an Android physical device with either the Android Market app or Google Play Services installed. Push notifications are less reliable on emulators and work only on the “Android with Google Play Services” emulator type.
- You can also use the Send Test Notification link in your external client app or connected app detail view to perform a "dry run" test without pinging a device. You can also use this feature with Notification Builder push notifications.

To begin, create a Google API project for your app. Your project must have the FCM for Android feature enabled. See [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging/) for instructions on setting up your project.

The setup process for your Google API project creates a key for your app. Once you’ve finished the project configuration, add the FCM key to your external client app or connected app settings.

**note:** Push notification registration occurs at the end of the OAuth login flow. Therefore, an app does not receive push notifications unless and until the user logs into a Salesforce organization.
