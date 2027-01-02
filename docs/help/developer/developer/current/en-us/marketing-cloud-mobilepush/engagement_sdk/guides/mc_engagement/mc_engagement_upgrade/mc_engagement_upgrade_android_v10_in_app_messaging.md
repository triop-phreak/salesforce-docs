---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83651fd15f990af591254fecbfc6cc89f9daca8b5c5646045ce6ac438fc3f4c2
title: In-App Messaging in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_in_app_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_in_app_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55ffdca3c6d6b60efdaede7703729b70cf926bd4e9fda0c789146ffe960ddd95
products:
  - Marketing Cloud Engagement
---
# In-App Messaging in Android Apps That Use SDK Version 10

The processes for implementing and customizing in-app messaging have been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md) -->. Then, use these code examples to update the in-app messaging code in your app.

## Implement IAM on Android

Use this code example to implement in-app messaging during SDK initialization.

```kotlin
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration options
    // Tell the SDK how to handle button clicks in an In-App Message
    setUrlHandler(UrlHandler { context, url, _ ->
      PendingIntent.getActivity(
        context,
        Random().nextInt(),
        Intent(Intent.ACTION_VIEW, url.toUri()),
        PendingIntent.FLAG_UPDATE_CURRENT
      )
    })
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```

## Optional Methods

Use this code example to set the in-app message listener.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->

  engagementSdk.inAppMessageManager.setInAppMessageListener(object :
    InAppMessageManager.EventListener {

    override fun shouldShowMessage(message: InAppMessage): Boolean {

      return if (shouldShowMessage /* Your Custom logic confirming to show in-app message */) {
        true
      } else {
        // Store message id for later
        val blockedMessageId = message.id
        false
      }
    }

    override fun didShowMessage(message: InAppMessage) = Unit
    override fun didCloseMessage(message: InAppMessage) = Unit
  })
}
```

## Prevent or Delay Message Display

Use this code example to prevent or delay the display of an in-app message.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  engagementSdk.inAppMessageManager.showMessage(blockedMessageId)
}
```

## Customize Display

Use this code example to customize the font used in an in-app message.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  engagementSdk.inAppMessageManager.setTypeface(appFontFace)
}
```

## Set Status Bar Color

Use this code example to set the status bar color of an in-app message.

```kotlin
MarketingCloudSdk.requestSdk { engagementSdk ->
  engagementSdk.inAppMessageManager.setStatusBarColor(
    ContextCompat.getColor(this as Context, R.color.colorPrimary)
  )
}
```
