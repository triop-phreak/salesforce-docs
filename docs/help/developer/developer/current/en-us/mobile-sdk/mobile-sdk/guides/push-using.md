---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a413de17526408c7f5e464464d7a4fdcb29f784be7f5f2d19c3e83a7ef742230
title: About Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-using.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-using.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa2aa3417114163af05fc7a74d5b37f97ba23d9df67383e8255c26c3b9f27db5
products:
  - Mobile App
---
# About Push Notifications

With the Salesforce notification service, you can develop and test push notifications in Mobile SDK custom apps. Mobile SDK provides APIs that you can implement to register devices with the push notification service. However, receiving and handling the notifications remain the responsibility of the developer.

Setup to receive push notification occurs on several levels:

- Configuring push services from the device technology provider (Apple for iOS, Google for Android)
- Configuring your Salesforce external client app or connected app definition to enable push notifications
- Configuring the Salesforce org to send push notifications to your app through one or more of these methods:
  - Implementing Apex triggers
  - Subscribing to Notification Builder custom notification types and pushing those notifications through Process Builder, Flow Builder, or the Connect REST API
  - Calling the push notification resource of the Connect REST API
- Making minor code changes to support registration in your Mobile SDK app
- Implementing a class extension to support decryption in iOS apps
- Registering the mobile device at runtime

You’re responsible for Apple or Google service configuration, external client app or connected app configuration, Apex or Connect REST API coding, and minor changes to your Mobile SDK app. Salesforce Mobile SDK handles runtime registration transparently.

For information on setting up mobile push notifications for your organization and creating your own custom notifications tray, see the [Mobile Notifications Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.pushImplGuide.meta/pushImplGuide/pns_overview.htm).
