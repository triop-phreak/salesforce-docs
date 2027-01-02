---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 494fe2a9ffcfb30263f9e963260f80f554fd07555fbebbebc36ffea52f548af1
title: Adding Mobile Sync to Existing Android Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-native-add-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-add-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 533d5f8cc4c796678e8785aa448b28b55f7b59492694c9e9f37329b6ad4d92b7
products:
  - Mobile App
---
# Adding Mobile Sync to Existing Android Apps

The following steps show you how to add Mobile Sync to an existing Android project (hybrid or native) created with Mobile SDK 4.0 or later.

1.  If your app is currently built on Mobile SDK 3.3 or earlier, upgrade your project to the latest SDK version as described in [Migrating from the Previous Release](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-migrating-from-previous.md).

2.  Add the Mobile Sync library project to your project. Mobile Sync uses SmartStore, so you also need to add that library if your project wasn’t originally built with SmartStore.

    1.  In Android Studio, add the `libs/MobileSync` project to your module dependencies.

3.  Throughout your project, change all code that uses the `SalesforceSDKManager` object to use `MobileSyncSDKManager` instead.

    **note:** If you do a project-wide search and replace, be sure _not_ to change the `KeyInterface` import, which should remain

    ```java
    import com.salesforce.androidsdk.app.SalesforceSDKManager.KeyInterface;
    ```
