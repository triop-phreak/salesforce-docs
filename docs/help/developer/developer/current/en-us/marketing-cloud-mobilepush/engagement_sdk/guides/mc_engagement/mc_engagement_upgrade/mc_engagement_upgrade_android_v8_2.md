---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2de3f8b4d05356c85ed8bb8558174560fc5a20e0afc3863f439b7d0e4917e839
title: Upgrade Android to SDK Version 8.2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v8_2.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v8_2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3aca9d3c6723f4bfbfede28b6bb85fb946ecae37b6116d130e13dc2a4a12a4a
products:
  - Marketing Cloud Engagement
---
# Upgrade Android to SDK Version 8.2

The MobilePush SDK for Android version 8.2.x is compiled using JDK 17. This version of the JDK meets the requirements of [Gradle](https://developer.android.com/build/releases/gradle-plugin#compatibility) and [Google](https://developer.android.com/build/jdks#compileSdk). For more information, see the [Change Log](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_changelog.md#android).

When you upgrade from 8.x to 8.2.x, you must make some changes to your app’s code.

## Add the New MobilePush SDK for Android

To upgrade to Android SDK version 8.2.x, add the SDK as a dependency to your `build.gradle` file, as shown in this example.

```js
implementation("com.salesforce.marketingcloud:marketingcloudsdk:8.2.x");
```

To use the latest SDK version, replace `8.2.x` with the latest version number available on the [Change Log](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_changelog.md).

## Update the PushModuleReadyListener Implementation

After you add the latest version of the SDK as a dependency and fetch that version in your project, modify your implementation of `PushModuleReadyListener`.

**note:** This step applies to Java-based implementations only. If your implementation uses Kotlin, skip this step.

Your existing `PushModuleReadyListener` implementation contains code similar to this example.

```java
SFMCSdk.requestSdk(new SFMCSdkReadyListener() {
  @Override
  public void ready(@NonNull SFMCSdk sfmcSdk) {
    sfmcSdk.mp(new PushModuleReadyListener() {
      @Override
      public void ready(@NonNull PushModuleInterface pushModuleInterface) {
        pushModuleInterface.get...
      }
    });
  }
});
```

Update the code to add a second `ready()` method that accepts a `ModuleInterface` parameter and casts it to `PushModuleInterface`, as shown in this example.

```java
SFMCSdk.requestSdk(new SFMCSdkReadyListener() {
  @Override
  public void ready(@NonNull SFMCSdk sfmcSdk) {
    sfmcSdk.mp(new PushModuleReadyListener() {
      @Override
      public void ready(@NonNull PushModuleInterface pushModuleInterface) {
        pushModuleInterface.get...
      }
      @Override
      public void ready(@NonNull ModuleInterface moduleInterface) {
        this.ready((PushModuleInterface) moduleInterface);
      }
    });
  }
});
```
