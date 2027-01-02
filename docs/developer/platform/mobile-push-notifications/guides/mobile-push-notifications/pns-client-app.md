---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2eae48d4f20f47eb5bf592179221e5a0de7d32addb13885dd72581626e2076d6
title: Step 3. Configure Your Mobile SDK App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-client-app.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b37ec5777ceef1a726d344076d2004af0f790440455d69f6e6816f0f66dc4be5
products:
  - Mobile App
---

# Step 3. Configure Your Mobile SDK App

In your Mobile SDK app, implement push notification protocols required by Salesforce and the device OS provider.

Follow the instructions for your target mobile platform (Android, iOS, or hybrid).

- **[Enable Push Notifications in a Salesforce Mobile SDK Android App](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app-android.md)**


    Perform these steps in your Android Mobile SDK app to receive push notifications.

- **[Enable Push Notifications in a Salesforce Mobile SDK iOS App](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app-ios.md)**


    Perform these steps in your iOS Mobile SDK app to receive push notifications.

- **[Enable Push Notifications in a Salesforce Mobile SDK Hybrid App](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app-hybrid.md)**


    Perform these steps in your hybrid Mobile SDK app to receive push notifications.

- **[Handle Notification Encryption in Salesforce Mobile SDK Apps](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-encrypted-notifications.md)**


    Mobile notifications travel from Salesforce, through third-party messaging services to mobile carriers, then on to mobile devices. Such an indirect path only increases the opportunities for malicious attacks. To guard against snooping or hacking, Salesforce encrypts Notification Builder notifications. Your app is responsible for decrypting these notifications.

- **[Build Your Own In-App Notification Feature](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-in-app-tray.md)**


    If you use the Salesforce mobile app, you’re familiar with the Salesforce Bell. The Bell provides an in-app notification tray that lists the current user’s most recent notifications. With Salesforce Notification APIs, you can design and build your own tray.
