---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e32454f834a3908f83157f6d2eb777f65ea6ce6109c816445ec7928ac9e1706a
title: Segment Location Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_ios_segment.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios_segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3de40801d139fb83a35d2507fc7aa894959c8da45aac9d423b21120ebab4b76a
products:
  - Marketing Cloud Engagement
---
# Segment Location Messages

You can deliver location messages to a subset of your audience by using the Salesforce Engagement SDK. When a mobile device breaks a geofence or comes into proximity of a Bluetooth beacon, the SDK triggers a callback to your mobile app. This callback is used to evaluate whether to show the message.

To determine whether to show the message, your app can apply criteria, including information within the message itself. For example, your app can:

- Show the message if the user's my store location is within the geofence region.
- Show the message if the user has items in the app shopping cart and if the message has an "abandonedCart":"true" custom key.
- Show the message only when the store is open based on the app's store location list and the region and local time.
- Don't show messages if the user isn't logged in to the app.
- Show specific messages based on the user's customer profile. For example, customers who are coffee lovers get messages about coffee, but customers who prefer pastry receive a message to "add a coffee" when they're in the shop.


**SDK v10+**


```
// Adopt the protocol in your app's class, which implements the
// sfmc_shouldShowLocationMessage:forRegion: method
class AppDelegate: UIResponder, UIApplicationDelegate, LocationDelegate

...
// After configuring the SDK, set the location delegate to the class that
// implements the sfmc_shouldShowLocationMessage:forRegion: method
MarketingCloudSdk.requestSdk { mc in
  mc?.setLocationDelegate(self)
}

// Implement the method to evaluate app logic to determine if a message should
// be shown. This example uses attributes and custom message keys to
// implement simple matching logic. Your implementation will vary according to
// your unique needs.
func sfmc_shouldShowLocationMessage(
  _ message: [AnyHashable : Any],
  forRegion region: [AnyHashable : Any]
) -> Bool {
  var shouldShow = false
  var attributesLoyaltyLevel = ""

  // Get a contact attribute previously set by your app from the SDK
  // In this example, "loyaltyLevel" indicates a customer contact value that
  // your app uses.
  var attributes: [AnyHashable : Any]? = nil
  MarketingCloudSdk.requestSdk { mc in
      attributes = mc?.attributes()
  }

  if attributes?.index(forKey: "loyaltyLevel") != nil {
    attributesLoyaltyLevel = attributes!["loyaltyLevel"] as! String
  }

  // Get the custom keys for a location message
  if (message["keys"] != nil) {
    let customKeys = message["keys"] as! [AnyHashable : Any]
    // get the "loyaltyLevel" custom key's value
    let messageLoyaltyLevel = customKeys["loyaltyLevel"] as! String

    // in this example, if the customer contact attribute is set to "gold"
    // AND the message's custom key is "gold", return true - this message
    // is valid to show for this customer

    // the SDK will display the location message, as the critera passed
    if (attributesLoyaltyLevel == "gold" && messageLoyaltyLevel == "gold") {
        shouldShow = true
    }
  }
  return shouldShow
}
```


**SDK v8**


```
// Adopt the protocol in your app's class, which implements the
// sfmc_shouldShowLocationMessage:forRegion: method
class AppDelegate: UIResponder, UIApplicationDelegate, LocationDelegate

...
// After configuring the SDK, set the location delegate to the class that
// implements the sfmc_shouldShowLocationMessage:forRegion: method
SFMCSdk.requestPushSdk { mp in
    mp.setLocationDelegate(self)
}
...

// Implement the method to evaluate app logic to determine if a message should
// be shown. This example uses attributes and message custom keys to
// implement simple matching logic. Your implementation will vary according to
// your unique needs.
func sfmc_shouldShowLocationMessage(
  _ message: [AnyHashable : Any],
  forRegion region: [AnyHashable : Any]
) -> Bool {
  var shouldShow = false
  var attributesLoyaltyLevel = ""

  // Get a contact attribute previously set by your app from the SDK
  // In this example, "loyaltyLevel" indicates a customer contact value that
  // your app uses.
  var attributes: [AnyHashable : Any]? = nil
  SFMCSdk.requestPushSdk { mp in
      attributes = mp.attributes()
  }

  if attributes?.index(forKey: "loyaltyLevel") != nil {
      attributesLoyaltyLevel = attributes!["loyaltyLevel"] as! String
  }

  // Get the custom keys for a location message
  if (message["keys"] != nil) {
    let customKeys = message["keys"] as! [AnyHashable : Any]
    // get the "loyaltyLevel" custom key's value
    let messageLoyaltyLevel = customKeys["loyaltyLevel"] as! String

    // in this example, if the customer contact attribute is set to "gold"
    // AND the message's custom key is "gold", return true - this message
    // is valid to show for this customer

    // the SDK will display the location message, as the critera passed
    if (attributesLoyaltyLevel == "gold" && messageLoyaltyLevel == "gold") {
      shouldShow = true
    }
  }
  return shouldShow
}
```


**SDK v7**


```
// adopt the protocol in your application's class which will implement the sfmc_shouldShowLocationMessage:forRegion: method
class AppDelegate: UIResponder, UIApplicationDelegate, MarketingCloudSDKLocationDelegate

...
// after configuring your SDK, set the location delegate to your class implementing the sfmc_shouldShowLocationMessage:forRegion: method
MarketingCloudSDK.sharedInstance().sfmc_setLocationDelegate(self)
...

// Implement the method to evaluate application logic to determine if a message should be shown.
// This example uses attributes and message custom keys to implement simple matching logic.
func sfmc_shouldShowLocationMessage(_ message: [AnyHashable : Any], forRegion region: [AnyHashable : Any]) -> Bool {
    var shouldShow = false
    var attributesLoyaltyLevel = ""

    // Get a contact attribute previously set by your app from the SDK.
    // In this example, "loyaltyLevel" indicates a customer contact value your solution uses.
    var attributes = MarketingCloudSDK.sharedInstance().sfmc_attributes()
    if attributes?.index(forKey: "loyaltyLevel") != nil {
        attributesLoyaltyLevel = attributes!["loyaltyLevel"] as! String
    }

    // Get the custom keys for the location message
    if (message["keys"] != nil) {
        let customKeys = message["keys"] as! [AnyHashable : Any]
        // get the "loyaltyLevel" custom key's value
        let messageLoyaltyLevel = customKeys["loyaltyLevel"] as! String

        // in this example, if the customer contact attribute is set to "gold"
        // AND the message's custom key is "gold", return true - this message
        // is valid to show for this customer

        // the SDK will display the location message, as the critera passed
        if (attributesLoyaltyLevel == "gold" && messageLoyaltyLevel == "gold") {
		    shouldShow = true
        }
    }
    return shouldShow
}
```


