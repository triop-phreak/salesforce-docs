---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32ab30ab620d43d0b9f80a2b54ade3f3095ba74c0cd8808809352968652d544f
title: Troubleshoot Multiple Push SDKs on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android_multiple_push_sdks.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android_multiple_push_sdks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 237bf3a0d8091add1f59aa97a1f7dd54fc2a29e963d9520e95468e4eb4e02c03
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Multiple Push SDKs on Android

While you can integrate multiple push SDKs into a single app, this approach can lead to complications and we can't guarantee reliable results. The following sections highlight some considerations you must keep in mind as you develop your app with multiple push SDK integrations. Areas of concern can include registration, geolocation, and more.

**important:** Any other push provider you choose must also allow a multiple push provider implementation.

## Remove SenderId from SDK Initialization

**important:** Don't set the [`SenderId`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.config/-push-feature-config/-builder/set-sender-id.html) during the SDK's initialization.

If the `SenderId` is set during initialization, the SDK attempts to fetch a push token from the Firebase SDK. Doing so can lead to inconsistencies in the token that is registered with Engagement.

## Handle Push Token

Set the push token in the SDK whenever it has been retrieved or updated from the Firebase SDK.

```
try {
  FirebaseMessaging.getInstance().token.addOnCompleteListener { task ->
    if (task.isSuccessful) {
      SFMCSdk.requestSdk { sdk ->
        sdk.mp {
          it.pushMessageManager.setPushToken(task.result)
        }
      }
    }
  }
} catch (e: java.lang.Exception) {
  Log.e(TAG, "Failed to retrieve InstanceId from Firebase.")
}
```

```
try {
  FirebaseMessaging.getInstance().token.addOnCompleteListener { task ->
    if (task.isSuccessful) {
      MarketingCloudSdk.requestSdk { sdk ->
        sdk.pushMessageManager.setPushToken(task.result)
      }
    }
  }
} catch (e: Exception) {
  Log.e(TAG, "Failed to retrieve InstanceId from Firebase.")
}
```

**important:** Not updating the SDK with a new push token when [`onNewToken`](https://firebase.google.com/docs/reference/android/com/google/firebase/messaging/FirebaseMessagingService) is triggered prevents Engagement from sending push messages to your application.

## Handle Push Message

When a push message is received from Engagement, pass it into the SDK to be presented.

```
class MessagingService : FirebaseMessagingService() {
  override fun onMessageReceived(message: RemoteMessage) {

    if (PushMessageManager.isMarketingCloudPush(message)) {
      SFMCSdk.requestSdk { sdk ->
        sdk.mp {
          it.pushMessageManager.handleMessage(message)
        }
      }
    } else {
      //Not from Marketing Cloud Engagement. Must handle yourself.
    }
  }
}
```

```
class MessagingService : FirebaseMessagingService() {
  override fun onMessageReceived(message: RemoteMessage) {

    if (PushMessageManager.isMarketingCloudPush(message)) {
      MarketingCloudSdk.requestSdk { sdk ->
        sdk.pushMessageManager.handleMessage(message)
      }
    } else {
      //Not from Engagement.  Must handle yourself.
    }
  }
}
```

**important:** Messages passed into [`handleMessage`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/MarketingCloudSdk/9.0/-marketing%20-cloud%20-s-d-k/com.salesforce.marketingcloud.messages.push/-push-message-manager/handle-message.html) that aren't from Engagement are ignored.

## See Also

- [Troubleshoot Issues on Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android.md)
