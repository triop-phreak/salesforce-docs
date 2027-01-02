---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd175c176f81eba28da9007f5db072e99299e522124472070b1270721a0bc2d2
title: Implement In-App Messaging on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_in-app_messages/mc_next_in-app_messages_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_in-app_messages_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2f55d41e731e3131e969be6df1439da489b678b3bd5aef1c0eb7e1e07a189c7
products:
  - Marketing Cloud Engagement
---
# Implement In-App Messaging on Android

To use certain in-app messaging features, such as button actions, you must change some SDK configurations.

## Required Methods for Button Actions

Marketers can configure the action that occurs when an end user taps a button on an in-app message. The SDK handles actions for `Notification Settings` and `Location Settings`, while actions for `Web URL` and `App URL` require that you implement [`UrlHandler`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/common/com.salesforce.marketingcloud/-url-handler/index.html) as a new SDK initialization method.

The following example shows how you can configure the SDK to handle button clicks in in-app messages.

```
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
    // Other configuration options
    // Tell the SDK how to handle button clicks in an In-App Message
    setUrlHandler { context, url, _ ->
      getActivity(
        context,
        Random().nextInt(),
        Intent(Intent.ACTION_VIEW, url.toUri()),
        PendingIntent.FLAG_UPDATE_CURRENT
      )
    }
  }.build()
}) {
  // TODO handle initialization status
}
```

## Optional Methods

To control aspects of message display and to get information about the in-app message display lifecycle, use the SDK’s optional in-app messaging [`EventListener`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/index.html)

After the SDK’s initialization is complete, you can register your in-app message [`EventListener`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/index.html) with [`InAppMessageManager`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/index.html).

```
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

### didShowMessage and didCloseMessage

The `didShowMessage` and `didCloseMessage` callback methods help ensure that you can appropriately manage your app’s view state. In-app messages are shown in an activity controlled by the SDK within your app’s activity stack. Your app is required to respond to a view appearing or disappearing.

- [`didShowMessage`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/did-show-message.html) is invoked when the in-app message is initially presented.

- [`didCloseMessage`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/did-close-message.html) is invoked after the user closes the message and includes the close reason.

### Prevent or Delay Message Display

You can delay or prevent an in-app message’s display. For example, you can choose to prevent an in-app message from displaying during the loading process, sign-in flow, and other situations. To prevent or delay message display, set the [`shouldShowMessage`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingfeaturemodule/com.salesforce.marketingcloud.inappmessagingfeature/-in-app-message-manager/-event-listener/should-show-message.html) method to return `false`.

Furthermore, you can capture data of any [in-app message](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingmodelsmodule/com.salesforce.marketingcloud.inappmessaging.models/-in-app-message/index.html) and use it for displaying the specific message at a later time. For example, you can present the message after an end user has successfully signed in by capturing the [`ID`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/inappmessagingmodelsmodule/com.salesforce.marketingcloud.inappmessaging.models/-in-app-message/id.html) of the message and showing that message later, as shown in this example.

```
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
  inAppMessagingFeatureModule.getInAppMessageManager().showMessage(blockedMessageInd)
}
```

### Customize Display

By default, in-app messages use your device’s system font. However, you can override the default font face to customize the appearance of an in-app message’s `title`, `body`, and `button` labels.

**note:** You can’t alter the font size since the message’s design defines it.

To set the display font, pass the SDK a valid [`TypeFace`](https://developer.android.com/reference/android/graphics/Typeface) for the device’s installed fonts, or your app’s custom fonts as shown in this example.

```
// set at configuration time
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
    setTypeface(appFontFace)
  }.build()
})

// OR set after configuration time
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
  inAppMessagingFeatureModule.getInAppMessageManager().setTypeface(appFontFace)
}
```

### Set Status Bar Color

The SDK doesn’t use [`AppCompatActivity`](https://developer.android.com/reference/androidx/appcompat/app/AppCompatActivity) and can’t inherit your app’s status bar color automatically. Instead, you must define a custom status bar color. The SDK applies this color on Android API versions that support the status bar color, which is Lollipop and newer.

```
// set at configuration time
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder().apply {
   setStatusBarColor(
      ContextCompat.getColor(this as Context, R.color.colorPrimary)
    )
  }.build()
})

// OR set after configuration time
InAppMessagingFeature.requestSdk { inAppMessagingFeatureModule ->
  inAppMessagingFeatureModule.getInAppMessageManager().setStatusBarColor(
    ContextCompat.getColor(this as Context, R.color.colorPrimary)
  )
}
```
