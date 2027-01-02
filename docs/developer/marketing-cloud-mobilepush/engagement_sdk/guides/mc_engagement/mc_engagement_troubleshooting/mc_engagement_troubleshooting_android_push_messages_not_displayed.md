---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b94ac4f0ee67b6d76f9fd185ee340fbbac1df66edff8e73272478282a9c7bcc5
title: Troubleshoot Push Messages Not Displayed on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_android_push_messages_not_displayed.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android_push_messages_not_displayed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6b8aff223538b9f371de8a04f55e76ec88240673de41679d7bea8e840d0b5fc
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Push Messages Not Displayed on Android

If you encounter issues receiving messages in an app that uses the Salesforce Engagement SDK, consider these troubleshooting steps.

- [Check the SDK log](#check-the-sdk-logs)
- [Send a test push](#send-a-test-push)
- [Evaluate the SDK state](#evaluate-the-sdk-state)

## Check the SDK Logs

1. Enable logging in the SDK.
2. Check the log for errors.

   The SDK provides verbose messages that are helpful in identifying and rectifying errors.

3. To capture the log output from the SDK, add the [MCLogListener](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud/-m-c-log-listener/index.html) interface.

   ```java
   // Enable SFMC logging
   SFMCSdk.setLogging(LogLevel.DEBUG, LogListener.AndroidLogger())

   // Set Log Level
   MarketingCloudSdk.setLogLevel(MCLogListener.VERBOSE)

   // Set Android Logcat Log Listener
   MarketingCloudSdk.setLogListener(MCLogListener.AndroidLogListener())
   ```

4. Implement a custom log listener.

   ```java
   // Custom Logger implementation
   class MyLogger : MCLogListener, LogListener {
       override fun out(level: Int, tag: String, message: String, throwable: Throwable?) {
           // level: VERBOSE, DEBUG, INFO, WARN, ERROR
           // Do something with the log output
       }

       override fun out(level: LogLevel, tag: String, message: String, throwable: Throwable?) {
           // level: DEBUG, WARN, ERROR
           // Do something with the log output
       }
     }

   // Set Custom Log Listener
   MarketingCloudSdk.setLogListener(MyLogger())
   ```

## Send a Test Push

To test whether your device can receive a push directly from FCM, follow these steps.

1. Get the push token from the SDK.

   <details>
   <summary>View code example for SDK version 8</summary>

   ```java
   SFMCSdk.requestSdk { sdk ->
     sdk.mp {
       it.pushMessageManager.pushToken?.let {
           token -> Log.d("TOKEN", token)
       }
     }
   }
   ```

   </details>

   <details>
   <summary>View code example for SDK version 7</summary>

   ```java
   MarketingCloudSdk.requestSdk { sdk ->
     Log.d("TOKEN", sdk.pushMessageManager.pushToken)
   }
   ```

   </details>

2. Use this script to send yourself a push message.

   ```bash
   #!/usr/bin/env bash
   export PUSH_TOKEN=#Use push token from SDK's PushMessageManager#getPushToken() method
   export FCM_SERVER_KEY=#Use value from Firebase console
   curl --header "Authorization: key=$FCM_SERVER_KEY" \
     --header Content-Type:"application/json" \
     https://fcm.googleapis.com/fcm/send \
     -d "{\"to\":\"$PUSH_TOKEN\",\"data\":{\"_m\":\"test_message\",\"alert\":\"It Worked!\",\"title\":\"Test Push\", \"_sid\":\"SFMC\"}}"
   ```

If your device successfully receives a message using the sample script but still can't receive a message from Marketing Cloud Engagement, follow these steps.

1. Wait 15 minutes after the first registration call for the device you're testing with to ensure your device is properly registered in Engagement.
2. Check the **List** you created in the Engagement UI and ensure the `DeviceId` you printed in [Logcat](https://developer.android.com/tools/logcat) shows up in the list.

**note:** For information about sending a test message in the Marketing Cloud Engagement, see [Send a Test Message to Validate Accuracy](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_test_send.htm).

## Evaluate the SDK state

Look through the output from the SDK's [`getSdkState()`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk/-s-f-m-c-sdk/get-sdk-state.html) method.

**note:** Sometimes the output from the SDK's Get State method can exceed Android's output length restrictions. Adding an `indentSpaces` to the output of JSONObjects can help bypass this restriction.

<details>
<summary>View code example for SDK version 8 and later</summary>

```java
if (BuildConfig.DEBUG) {

  // Enable Logging _BEFORE_ calling the SDK's configure/init method
  SFMCSdk.setLogging(LogLevel.DEBUG, LogListener.AndroidLogger())
  MarketingCloudSdk.setLogLevel(VERBOSE)
  MarketingCloudSdk.setLogListener(MCLogListener.AndroidLogListener())

  // When the SDK is ready, output its state to the logs
  SFMCSdk.requestSdk {

    // Specifically get the push state information
    with(it.getSdkState()["PUSH"] as JSONObject) {

      // General Troubleshooting
      Log.i("~#SdkState", "initConfig: ${this["initConfig"]}")
      Log.i("~#SdkState", "initStatus: ${this["initStatus"]}")
      Log.i("~#SdkState", "PushMessageManager: ${(this["PushMessageManager"] as JSONObject).toString(2)}")
      Log.i("~#SdkState", "RegistrationManager: ${(this["RegistrationManager"] as JSONObject).toString(2)}")

      // Troubleshoot InApp Messages
      Log.i("~#SdkState", "InAppMessageManager: ${(this["InAppMessageManager"] as JSONObject).toString(2)}")
      Log.i(
        "~#SdkState",
        "InApp Messages: ${((this["InAppMessageManager"] as JSONObject)["messages"] as JSONArray).toString(2)}"
      )

      // Get Everything
      Log.i("~#SdkState", "InApp Events: ${(this["Event"] as JSONObject).toString(2)}")
    }
  }
}
```

</details>

<details>
<summary>View code example for SDK version 7</summary>

```java
if (BuildConfig.DEBUG) {

  // Enable Logging _BEFORE_ calling the SDK's configure/init method
  MarketingCloudSdk.setLogLevel(VERBOSE)
  MarketingCloudSdk.setLogListener(MCLogListener.AndroidLogListener())

  // When the SDK is ready, output its state to the logs
  MarketingCloudSdk.requestSdk {

    // Specifically get the push state information
    with(it.sdkState) {

      // General Troubleshooting
      Log.i("~#SdkState", "initConfig: ${this["initConfig"]}")
      Log.i("~#SdkState", "initStatus: ${this["initStatus"]}")
      Log.i("~#SdkState", "PushMessageManager: ${(this["PushMessageManager"] as JSONObject).toString(2)}")
      Log.i("~#SdkState", "RegistrationManager: ${(this["RegistrationManager"] as JSONObject).toString(2)}")

      // Troubleshoot InApp Messages
      Log.i("~#SdkState", "InAppMessageManager: ${(this["InAppMessageManager"] as JSONObject).toString(2)}")
      Log.i(
        "~#SdkState",
        "InApp Messages: ${((this["InAppMessageManager"] as JSONObject)["messages"] as JSONArray).toString(2)}"
      )

      // Get Everything
      Log.i("~#SdkState", "InApp Events: ${(this["Event"] as JSONObject).toString(2)}")
    }
  }
}
```

</details>

When you debug push messaging, focus on the [NotificationManager](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/index.html) and [PushMessageManager](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.push/-push-message-manager/index.html) sections for key insights.

<details>
<summary>View code example for SDK version 8</summary>

```json
{
  "sfmcSDKVersion": "1.0.2",
  "PUSH": {
    "initConfig": "MarketingCloudConfig(applicationId=<redacted>, accessToken=<redacted>, senderId=<redacted>, marketingCloudServerUrl=http://localhost:43683/, mid=null, analyticsEnabled=true, geofencingEnabled=true, inboxEnabled=true, piAnalyticsEnabled=true, proximityEnabled=true, markMessageReadOnInboxNotificationOpen=true, delayRegistrationUntilContactKeyIsSet=false, useLegacyPiIdentifier=true, notificationCustomizationOptions={notificationBuilder=com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces}, urlHandler=com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces@6b985d4, appPackageName=com.salesforce.marketingcloud.explorer.debug, appVersionName=8.0.5-SNAPSHOT.DEBUG, predictiveIntelligenceServerUrl=https://app.igodigital.com/api/v1/collect/process_batch)",
    "initStatus": "InitializationStatus(status=SUCCESS, unrecoverableException=null, locationsError=false, playServicesStatus=0, playServicesMessage=SUCCESS, encryptionChanged=false, storageError=false, proximityError=false, messagingPermissionError=false, sslProviderEnablementError=false, initializedComponents=[BehaviorManager, LifecycleManager, RequestManager, AlarmScheduler, SyncRoute, ControlChannel, LocationManager, ProximityManager, AnalyticsManager, InboxMessageManager, NotificationManager, RegionMessageManager, PushMessageManager, RegistrationManager, InAppMessageManager, Event], isUsable=true)",
    "RequestManager": {},
    "AlarmScheduler": {
      "pending_alarms": {}
    },
    "ControlChannel": {
      "flag": "NONE"
    },
    "LocationManager": {
      "geofencingEnabled": true,
      "proximityEnabled": true,
      "apiCode": 0,
      "apiMessage": "SUCCESS",
      "locationRequests": 0,
      "locationsReceived": 0,
      "geofenceEvents": 0
    },
    "ProximityManager": {
      "proximityEnabled": true,
      "enteredEvents": 0,
      "exitedEvents": 0
    },
    "AnalyticsManager": {
      "bet_analytics": true,
      "et_analytics": true,
      "pi_analytics": true,
      "device_stats": true
    },
    "InboxMessageManager": {
      "inbox_messages": "[]"
    },
    "NotificationManager": {
      "notificationsEnabled": true,
      "shouldShowNotificationListener": "com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces"
    },
    "RegionMessageManager": {
      "geofenceMessagingEnabled": false,
      "proximityMessagingEnabled": false,
      "geofence_regions": "[]",
      "geofence_region_messages": "[]",
      "proximity_regions": "[]",
      "proximity_region_messages": "[]",
      "boot_complete_permission": true
    },
    "PushMessageManager": {
      "pushEnabled": true,
      "tokenRefreshListeners": [
        "com.salesforce.marketingcloud.explorer.sdk.SdkModule$$ExternalSyntheticLambda1"
      ],
      "debugInfo": {
        "senderId": "<redacted>",
        "deviceToken": "<redacted>",
        "firebaseApps": [
          "FirebaseApp{name=[DEFAULT], options=FirebaseOptions{applicationId=1:<redacted>:android:<redacted>, apiKey=<redacted>, databaseUrl=null, gcmSenderId=null, storageBucket=null, projectId=et-public-demo-app}}"
        ],
        "c2dmReceiver": [
          {
            "name": "com.google.firebase.iid.FirebaseInstanceIdReceiver",
            "priority": 0
          }
        ],
        "instanceIdService": [],
        "messagingService": [
          {
            "name": "com.salesforce.marketingcloud.messages.push.MCFirebaseMessagingService",
            "priority": -1
          },
          {
            "name": "com.google.firebase.messaging.FirebaseMessagingService",
            "priority": -500
          }
        ]
      }
    },
    "RegistrationManager": {
      "current_registration": {
        "deviceID": "18324364E1C9D141F1ABC9E8B33FC5938C5DA61B0E52AB8E434CBD202ED9BD93",
        "device_Token": "<redacted>",
        "sdk_Version": "8.0.5.0",
        "app_Version": "8.0.5-SNAPSHOT.DEBUG : 23600000",
        "dST": false,
        "location_Enabled": false,
        "proximity_Enabled": false,
        "platform_Version": "12",
        "push_Enabled": true,
        "timeZone": "-18000",
        "platform": "Android",
        "hwid": "Google Pixel 4",
        "etAppId": "<redacted>",
        "locale": "en_US",
        "tags": ["ALL", "Android", "DEBUG"],
        "attributes": []
      },
      "last_sent_timestamp": "2022-03-09T18:10:41.107Z"
    },
    "InAppMessageManager": {
      "messages": [],
      "eventListener": "com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces",
      "subscriberToken": "null",
      "custom_font_set": false,
      "status_bar_color": -13615201
    },
    "Event": {
      "triggers": []
    }
  }
}
```

</details>

<details>
<summary>View code example for SDK version 7</summary>

```json
{
  "initConfig": "MarketingCloudConfig(applicationId=<redacted>, accessToken=<redacted>, senderId=<redacted>, marketingCloudServerUrl=http://localhost:39241/, mid=null, analyticsEnabled=true, geofencingEnabled=true, inboxEnabled=true, piAnalyticsEnabled=true, proximityEnabled=true, markMessageReadOnInboxNotificationOpen=true, delayRegistrationUntilContactKeyIsSet=false, useLegacyPiIdentifier=true, notificationCustomizationOptions={smallIconResId=2131230860, launchIntentProvider=com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces, channelIdProvider=com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces}, urlHandler=com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces@1133e7c, appPackageName=com.salesforce.marketingcloud.explorer.debug, appVersionName=7.4.4.DEBUG, predictiveIntelligenceServerUrl=https://app.igodigital.com/api/v1/collect/process_batch)",
  "initStatus": "InitializationStatus(status=SUCCESS, unrecoverableException=null, locationsError=false, playServicesStatus=0, playServicesMessage=SUCCESS, encryptionChanged=false, storageError=false, proximityError=false, messagingPermissionError=false, sslProviderEnablementError=false, initializedComponents=[BehaviorManager, LifecycleManager, RequestManager, AlarmScheduler, SyncRoute, ControlChannel, LocationManager, ProximityManager, AnalyticsManager, InboxMessageManager, NotificationManager, RegionMessageManager, PushMessageManager, RegistrationManager, InAppMessageManager, Event], isUsable=true)",
  "RequestManager": {},
  "AlarmScheduler": {
    "pending_alarms": {}
  },
  "ControlChannel": {
    "flag": "NONE"
  },
  "LocationManager": {
    "geofencingEnabled": true,
    "proximityEnabled": true,
    "apiCode": 0,
    "apiMessage": "SUCCESS",
    "locationRequests": 0,
    "locationsReceived": 0,
    "geofenceEvents": 0
  },
  "ProximityManager": {
    "proximityEnabled": true,
    "enteredEvents": 0,
    "exitedEvents": 0
  },
  "AnalyticsManager": {
    "bet_analytics": true,
    "et_analytics": true,
    "pi_analytics": true,
    "device_stats": true
  },
  "InboxMessageManager": {
    "inbox_messages": "[]"
  },
  "NotificationManager": {
    "notificationsEnabled": true,
    "shouldShowNotificationListener": "com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces"
  },
  "RegionMessageManager": {
    "geofenceMessagingEnabled": false,
    "proximityMessagingEnabled": false,
    "geofence_regions": "[]",
    "geofence_region_messages": "[]",
    "proximity_regions": "[]",
    "proximity_region_messages": "[]",
    "boot_complete_permission": true
  },
  "PushMessageManager": {
    "pushEnabled": true,
    "tokenRefreshListeners": [
      "com.salesforce.marketingcloud.explorer.sdk.SdkModule$$ExternalSyntheticLambda1",
      "com.salesforce.marketingcloud.explorer.sdk.SdkModule$$ExternalSyntheticLambda1"
    ],
    "debugInfo": {
      "senderId": "<redacted>",
      "deviceToken": "<redacted>",
      "firebaseApps": [
        "FirebaseApp{name=[DEFAULT], options=FirebaseOptions{applicationId=<redacted>, apiKey=<redacted>, databaseUrl=null, gcmSenderId=null, storageBucket=null, projectId=et-public-demo-app}}"
      ],
      "c2dmReceiver": [
        {
          "name": "com.google.firebase.iid.FirebaseInstanceIdReceiver",
          "priority": 0
        }
      ],
      "instanceIdService": [],
      "messagingService": [
        {
          "name": "com.salesforce.marketingcloud.messages.push.MCFirebaseMessagingService",
          "priority": -1
        },
        {
          "name": "com.google.firebase.messaging.FirebaseMessagingService",
          "priority": -500
        }
      ]
    }
  },
  "RegistrationManager": {
    "current_registration": {
      "deviceID": "CECBFF7A84675A152774E60FDE7C461263DFF3957013B0771B39D89F2EA6D41B",
      "device_Token": "<redacted>",
      "sdk_Version": "7.4.4",
      "app_Version": "7.4.4.DEBUG : 23240000",
      "dST": false,
      "location_Enabled": false,
      "proximity_Enabled": false,
      "platform_Version": "14",
      "push_Enabled": true,
      "timeZone": 19800,
      "platform": "Android",
      "hwid": "Google Pixel 7",
      "etAppId": "<redacted>",
      "locale": "en_US",
      "tags": ["ALL", "Android", "DEBUG"],
      "attributes": []
    },
    "last_sent_timestamp": "2024-04-22T07:45:35.509Z"
  },
  "InAppMessageManager": {
    "messages": [],
    "eventListener": "com.salesforce.marketingcloud.explorer.sdk.SdkInterfaces",
    "subscriberToken": "<redacted>",
    "custom_font_set": false,
    "status_bar_color": -13615201
  },
  "Event": {
    "triggers": []
  }
}
```

</details>

If you’ve implemented multiple push providers, review [Troubleshoot Multiple Push SDKs](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android_multiple_push_sdks.md) for more information.

## See Also

- [Troubleshoot Issues on Android Apps](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_android.md)
