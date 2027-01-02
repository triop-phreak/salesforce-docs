---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc37fa15348db77ddc07b84704e0730006acddab074b85bff174fb87ac43a40c
title: Data Protection and Security in the Service Chat SDK for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-android/guides/android-data-protection.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-data-protection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a09d6a8d6a89354e6cdc3313c4a6fac15092dd2b2a5f935e5dfc3d531effcc5
products:
  - Service Cloud
---

# Data Protection and Security in the Service Chat SDK for Android

The Service Chat SDK does not collect or store personal data from its users. We ensure that data is secure both locally and when in transit.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

- **Secure data at rest**. We don't store personal data about the user. We manage keys using the Android Keystore. All content fetched from Salesforce servers is stored locally using AES-256 encryption.
- **Secure data in transit**. All network communication occurs over SSL using TLS 1.2.
