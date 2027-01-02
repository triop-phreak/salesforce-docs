---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a32f3cb39060709bd68927dd9f80c1d45d1667f2454b822ddee6ae531e3cdec
title: Location Messaging in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_location_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_location_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f4451940062827499355f786a3d41cf70087eab3b2995a747605c4cf674f308
products:
  - Marketing Cloud Engagement
---
# Location Messaging in iOS Apps That Use SDK Version 10

The steps for implementing location messaging have changed in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use these code examples to update the location messaging code in your app.

## Enable Location Tracking

Use this code example to enable location tracking. This step is required to send geofence and beacon messages to your app.

```swift
MarketingCloudSdk.requestSdk { mc in
    mc?.startWatchingLocation()
}
```

## Get Device Location

This code example shows how to get the device’s last known location using version 10 of the SDK.

```swift
MarketingCloudSdk.requestSdk { mc in
  let location = mc?.lastKnownLocation()
}
```

## Background Location Updates

Implement the handler for background location updates in your application delegate class. This code example shows how to implement the handler using version 10 of the SDK.

```swift
MarketingCloudSdk.requestSdk { mc in
  let location = mc?.lastKnownLocation()
}
```

## Segment Location Messages

This code example shows how to implement location message segmentation using version 10 of the SDK.

```swift
// Adopt the protocol in your app’s class, which implements the
// sfmc_shouldShowLocationMessage:forRegion: method
class AppDelegate: UIResponder, UIApplicationDelegate, LocationDelegate

...
// After configuring the SDK, set the location delegate to the class that
// implements the sfmc_shouldShowLocationMessage:forRegion: method
MarketingCloudSdk.requestSdk { mc in
  mc?.setLocationDelegate(self)
}

// Implement the method to evaluate app logic to determine if a message should
// be shown. This example uses MobilePush attributes and message custom keys to
// implement simple matching logic. Your implementation will vary according to
// your unique needs.
func sfmc_shouldShowLocationMessage(
  _ message: [AnyHashable : Any],
  forRegion region: [AnyHashable : Any]
) -> Bool {
  var shouldShow = false
  var attributesLoyaltyLevel = ""

  // Get a MobilePush contact attribute previously set by your app from the SDK
  // In this example, "loyaltyLevel" indicates a customer contact value that
  // your app uses.
  var attributes: [AnyHashable : Any]? = nil
  MarketingCloudSdk.requestSdk { mc in
      attributes = mc?.attributes()
  }

  if attributes?.index(forKey: "loyaltyLevel") != nil {
    attributesLoyaltyLevel = attributes!["loyaltyLevel"] as! String
  }

  // get the custom key’s for this MobilePush Location message
  if (message["keys"] != nil) {
    let customKeys = message["keys"] as! [AnyHashable : Any]
    // get the "loyaltyLevel" custom key’s value
    let messageLoyaltyLevel = customKeys["loyaltyLevel"] as! String

    // in this example, if the customer contact attribute is set to "gold"
    // AND the message’s custom key is "gold", return true - this message
    // is valid to show for this customer

    // the SDK will display the location message, as the critera passed
    if (attributesLoyaltyLevel == "gold" && messageLoyaltyLevel == "gold") {
        shouldShow = true
    }
  }
  return shouldShow
}
```
