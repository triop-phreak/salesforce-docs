---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d34ce777ac4fceb324db9e58dc2946942adb48c26afc234db0fbe8546dd51e4a
title: Initialize the SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android_initialize.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_android_initialize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2288430d6fb62a8748c352ab9c9003e871e34c735b94197ef355129b26d6e5c
products:
  - Marketing Cloud Engagement
---
# Initialize the SDK

Initialize the SDK during the execution of the `onCreate` method for your [Application](https://developer.android.com/reference/android/app/Application) class. Initialization requires configuration data for your Marketing Cloud Engagement application.

Before you initialize the SDK, [configure your app in Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_mce_configure.md) and obtain the `App ID`, `Access Token`, `App Endpoint`, and `MID` values.


**v10+**

For SDK version 10 or higher, use this code.

```java
 class MyApplication : Application() {
  override fun onCreate() {
    super.onCreate()

    // Initialize logging _before_ initializing the SDK to avoid losing valuable debugging information.
    if(BuildConfig.DEBUG) {
      SFMCSdk.setLogging(LogLevel.DEBUG, LogListener.AndroidLogger())
      MarketingCloudSdk.setLogLevel(MCLogListener.VERBOSE)
      MarketingCloudSdk.setLogListener(MCLogListener.AndroidLogListener())
    }

    SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
      engagementModuleConfig = MarketingCloudConfig.builder().apply {
          setApplicationId("{mc_application_id}")
          setAccessToken("{mc_access_token}")
          setMarketingCloudServerUrl("{marketing_cloud_url}")
          // Other configuration options
      }.build(applicationContext)
    }) { initStatus ->
      // Handle initialization status
    }
  }
}
```


**v8 and 9**

For version 8 or 9 of the SDK, use `SFMCSdk` to initialize the `MarketingCloudSdk`.

```java
class MyApplication : Application() {
  override fun onCreate() {
    super.onCreate()

    // Initialize logging _before_ initializing the SDK to avoid losing valuable debugging information.
    if(BuildConfig.DEBUG) {
      SFMCSdk.setLogging(LogLevel.DEBUG, LogListener.AndroidLogger())
      MarketingCloudSdk.setLogLevel(MCLogListener.VERBOSE)
      MarketingCloudSdk.setLogListener(MCLogListener.AndroidLogListener())
    }

    SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
      pushModuleConfig = MarketingCloudConfig.builder().apply {
        setApplicationId("{mc_application_id}")
        setAccessToken("{mc_access_token}")
        setSenderId("{fcm_sender_id}")
        setMarketingCloudServerUrl("{marketing_cloud_url}")
        setNotificationCustomizationOptions(
          NotificationCustomizationOptions.create(R.drawable.ic_notification_icon)
        )
        // Other configuration options
      }.build(applicationContext)
    }) { initStatus ->
      // TODO handle initialization status
    }
  }
}
```


**v7**

If you use version 7 of the SDK, use this code.

```java
class MyApplication : Application() {

  override fun onCreate() {
    super.onCreate()

    // Initialize logging _before_ initializing the SDK to avoid losing valuable debugging information.
    if(BuildConfig.DEBUG) {
      MarketingCloudSdk.setLogLevel(MCLogListener.VERBOSE)
      MarketingCloudSdk.setLogListener(MCLogListener.AndroidLogListener())
    }

    MarketingCloudSdk.init(applicationContext as Application, MarketingCloudConfig.builder().apply {
      setApplicationId("{mc_application_id}")
      setAccessToken("{mc_access_token}")
      setSenderId("{fcm_sender_id}")
      setMarketingCloudServerUrl("{marketing_cloud_url}")
      setMid("{mid}")
      setNotificationCustomizationOptions(
        NotificationCustomizationOptions.create(R.drawable.ic_notification_icon)
      )
      // Other configuration options
    }.build(applicationContext)) { status ->
      // TODO handle initialization status
    }
  }
}
```



To ensure that the SDK can send messages while the app is in the background, call the SDK’s `configure` method and initialize the `pushModuleConfig` from your app’s `onCreate` method.

## See Also

- [Customizing Push Notifications in Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_android_customize.md)
- [Troubleshoot Initialization and Registration](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android_initialization_errors.md)
