---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05b75639249281a59759c16c5135c4130319494b77f4857958337fc7074b1344
title: Requirements for the Service Chat SDK for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-android/guides/android-sdk-prereqs.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-sdk-prereqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 801fd6039e5473f6292bfe291e20f0c5f9d77e437b56a008c2aedb75969ab85e
products:
  - Service Cloud
---

# Requirements for the Service Chat SDK for Android

The Salesforce org, SDK development, and mobile app requirements for using the Service Chat SDK.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

## Salesforce Org Requirements

The Service Chat SDK can be used with both Lightning Experience and Salesforce Classic. However, the SOS agent widget currently works only in Salesforce Classic.



## SDK Requirements

This SDK requires [Android](https://www.android.com/) API level 21 (5.0, Lollipop) or newer. You can access the SDK using either Java or Kotlin.

## App Permission Requirements

The SDK inserts permission requirements into the manifest of your compiled application package.

| Permission                                |
| ----------------------------------------- |
| **General Purpose Permissions**           |
| android.permission.ACCESS_NETWORK_STATE   |
| android.permission.INTERNET               |
| android.permission.READ_EXTERNAL_STORAGE  |
| android.permission.WRITE_EXTERNAL_STORAGE |
| **Real-Time Chat and Video Permissions**  |
| android.permission.CAMERA                 |
