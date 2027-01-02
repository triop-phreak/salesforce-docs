---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6ec00a97540e969a3444ae3d2ee70a9ef097237ea4f6d05f55af2a4002c2201
title: Listen for Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android_events_listen.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_events_listen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6b221b6f36c37c8e5a568d9f981e8b75f8efaee69a17ae4d77345cc7abb546e
products:
  - Marketing Cloud Engagement
---
# Listen for Events

Control message display and get information about the in-app message display lifecycle by using the in-app messaging [EventListener](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/index.html).

After the SDK initializes, register your in-app message [EventListener](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/index.html) with [InAppMessageManager](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/index.html).


**SDK v11**


Use this code to register an event listener in version 11 of the SDK for Android.

```java
// Set at configuration time
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
   setEventListener(object : InAppMessageManager.EventListener {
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
     override fun didCloseMessage(message: InAppMessage, action: InAppMessageCloseAction) = Unit
   })
  }.build()
})

// Or set at anytime after configuration
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
  inAppMessagingFeatureModule.getInAppMessageManager().setInAppMessageListener(...)
}
```


**SDK v10**


Use this code to register an event listener in version 10 of the SDK for Android.

```java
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


**SDK v8**


Use this code to register an event listener in version 8 of the SDK for Android.

```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    it.inAppMessageManager.setInAppMessageListener(object : InAppMessageManager.EventListener {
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
}
```


**SDK v7**


Use this code to register an event listener in version 7 of the SDK for Android.

```java
MarketingCloudSdk.requestSdk { sdk ->
  sdk.inAppMessageManager.setInAppMessageListener(object : InAppMessageManager.EventListener {

    override fun shouldShowMessage(message: InAppMessage): Boolean {

      return if (shouldShowMessage /* Your Custom logic confirming to show in-app message */) {
        true
      } else {
        // Store message id for later
        val blockedMessageId = message.id()
        false
      }
    }

    override fun didShowMessage(message: InAppMessage) = Unit
    override fun didCloseMessage(message: InAppMessage) = Unit
  })
}
```


