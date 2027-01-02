---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3ae0bea34373870ef5cbf3a412a276868b2f9671ac6c397a3e5bfea8d631716
title: Data Protection and Security in the Service Chat SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/ios-data-protection.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/ios-data-protection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd34b8a3efa3aefff88c74a85765a2320e4eecf8739e64f4745e018cf39ddcc5
products:
  - Service Cloud
---

# Data Protection and Security in the Service Chat SDK for iOS

The Service Chat SDK does not collect or store personal data from its users. We ensure that data is secure both locally and when in transit.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

- **Secure data at rest**. We don't store personal data about the user. We manage keys using iOS Keychain Services. All content fetched from Salesforce servers is stored locally using AES-128 encryption. When the user logs out, we remove all user-specific data from the device.
- **Secure data in transit**. All network communication occurs over SSL using TLS 1.2.
