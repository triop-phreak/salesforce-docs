---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59934d52fe3c4f73bbed66139fedc6a74bcb09843728d37612eed933c30cf5a7
title: Enable Beacon Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_ios_beacon_enable.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios_beacon_enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d98f9f08f865ea19aa3a3dcc8ae55fbcf8907b1db346d4b61bc99c021f000d4
products:
  - Marketing Cloud Engagement
---
# Enable Beacon Support

Beacon support is enabled when you implement the location requirements for iOS location messaging.

To range for beacons in the background, add an entry to your app's `Info.plist`. This permission ensures that your app can range for beacons when your app is in the background or suspended.

**important:** The SDK suppresses beacon messages with no content. If you include AMPscript or a merge field in your message that returns an empty string, your app doesn't display that message to the user.

To understand how beacons behave in different situations, see _Salesforce Help_: [MobilePush Beacon Scenarios](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_beacon_behavior.htm).

If you create your own `CLLocationManager` object, we can't guarantee that features of our SDK work as intended.

If you have enabled notifications using MarketingCloudSDK and have called `mp.startWatchingLocation()`, you can access the device's last known location using the SDK.


**SDK v10+**


```
MarketingCloudSdk.requestSdk { mc in
  let location = mc?.lastKnownLocation()
}
```


**SDK v8**


```
SFMCSdk.requestPushSdk { mp in
  let location = mp.lastKnownLocation()
}
```


**SDK v7**


```
let location = MarketingCloudSDK.sharedInstance().sfmc_lastKnownLocation()
```


