---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a0af5c43f7b6a9d0f07d574d0e482a9367da08666285c222c775b4d9915f7a3
title: Integrate the Mobile App Messaging SDK with your Android App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_android/mc_next_integrate_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebeea600a42a42f1ee738e96ad45603ec36394386af0881ff92c38750b636975
products:
  - Marketing Cloud Engagement
---
# Integrate the Mobile App Messaging SDK with your Android App

To use mobile app messaging features in your app, integrate the Mobile App Messaging SDK and its dependencies into your app.

## Add the Dependencies

Update the `settings.gradle` file for your app to include the required dependencies for the SDK.

**note:** Replace `{currentVersion}` in this example with the latest SDK version number from the [change log](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_changelog.md#android). To use the latest patch release automatically, use a dynamic version in the form `major.minor.+` instead of an exact version number, for example, `1.3.+`.

```java
dependencyResolutionManagement {
  repositories {
    maven ("https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/repository")
    // other repositories
  }
}

dependencies {
  implementation 'com.salesforce.marketingcloud:mobileappmessagingsdk:{currentVersion}'
}
```

## Initialize the SDK

Initialize the SDK during the execution of the `onCreate` method for your [Application](https://developer.android.com/reference/android/app/Application) class. This code example shows how to initialize the SDK.

```java
class SDKTestApp : Application() {

  override fun onCreate() {
    super.onCreate()
    if(BuildConfig.DEBUG){
      // Debug logging for all modules enabled for debug builds
      SFMCSdk.setLogging(LogLevel.DEBUG, LogListener.AndroidLogger())
      // Enable debug logging just for MAM module
      SFMCSdk.setLogging(LogLevel.DEBUG, LogListener.AndroidLogger(), ModuleLogger.MAM)
    }

    SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
      this.mamModuleConfig = MobileAppMessagingConfig.builder()
        .moduleApplicationId("YOUR_APP_ID")
        .tenantId("YOUR_TENANT_ID")
        .accessToken("YOUR_ACCESS_TOKEN")
        .endpointUrl("ENDPOINT_URL")
        .build()
    }){ initStatus ->
      // Handle initialization status
    }
  }
}
```

If you don’t call the SDK’s `configure` method and initialize the `mamModuleConfig` from your app’s `onCreate` method, the SDK can’t send notifications to the app while it’s in the background.
