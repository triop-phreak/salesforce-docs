---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eefe10dac0c2e389fc4d69e9267a0738a720946a727a6201dc3300b36e2ac111
title: Notification Builder Platform Push Payloads
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-push-payload.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-push-payload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30b85256b8fecc4cb7414ca052a79abe78f2b702c3984b355542c352f95158d5
products:
  - Mobile App
---

# Notification Builder Platform Push Payloads

Learn about how we handle push payload content for custom notifications.

Notification Builder Platform provides mobile push notifications for iOS apps through the Apple Push Notification Service (APNs) and for Android apps through the Firebase Cloud Messaging (FCM).

Push payloads are sent with encrypted content when the mobile app supplies an RSA public encryption key upon push registration with the Salesforce push notification service. When a payload is sent from a customer org to a user’s device, the mobile app processes and decrypts the payload. For more details about key registration and payload decryption, see the [Mobile SDK Development Guide](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/intro.htm).

Push payloads are sent with unencrypted content if the mobile app doesn’t provide an encryption key.
