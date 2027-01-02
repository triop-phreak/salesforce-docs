---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98514530671dca862662117c2071a4cbae194010f35457bad3b16c0f5a26d8fc
title: Analytics in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_analytics.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_analytics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1cf9f05385dc0326a551516f3523d9990d2ef1ea5ed93631b5d3e172c46e0f
products:
  - Marketing Cloud Engagement
---
# Analytics in iOS Apps That Use SDK Version 10

The processes for enabling and using analytics features have been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use these code examples to update the analytics code in your app.

## Enable Analytics During SDK Initialization

Use this code example to enable analytics during SDK initialization.

```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the SDK about the notification
  PushFeature.requestSdk { pushFeature in
    pushFeature?.setNotificationResponse(response)
  }
  completionHandler()
}
```

## Analytics Attribution

Use this code example to set the Predictive Intelligence Identifier in the SDK’s AnalyticsManager.

```swift
MarketingCloudSdk.requestSdk { mc in
  // Example: Setting and clearing pi identifier.
  // Setting the pi identifier
  mc?.setPiIdentifier("example@email.com")

  // Clearing the pi identifier
  mc?.setPiIdentifier(nil)
}
```

## Track Cart Contents

Use this code example to track the contents of an in-app shopping cart.

```swift
MarketingCloudSdk.requestSdk { mc in
  let cartItem = mc?.cartItemDictionary(
    price:  1.10,
    quantity: 1,
    item: "123456",
    uniqueId: "uniqueId_123456"
  )
  let cart = mc?.cartDictionary(cartItem: [cartItem])
  mc?.trackCartContents(cart!)
}
```

## Track Cart Conversion

Use this code example to track the conversion of an in-app shopping cart.

```swift
MarketingCloudSdk.requestSdk { mc in
  let cartItem = mc?.cartItemDictionary(
    price:  1.10,
    quantity: 1,
    item: "123456",
    uniqueId: "uniqueId_123456"
  )
  let cart = mc?.cartDictionary(cartItem: [cartItem])
  let order = mc?.orderDictionary(
    orderNumber: "123456",
    shipping: 2.11,
    discount: 4.99,
    cart: cart!
  )
  mc?.trackCartConversion(order!)
}
```

## Track Page Views

Use this code example to track the page views in your app.

```swift
MarketingCloudSdk.requestSdk { mc in
  mc?.trackPageView(
    url: "http://my.example.com",
    title: "page title",
    item: "item name",
    search: "search term"
  )
}
```

## Track Inbox Message Opens

Use this code example to track the opens of an inbox message.

```swift
func tableView(_ tableView: UITableView, didSelectRowAt indexPath: IndexPath) {
  let inboxMessage = dataSourceArray[indexPath.row]
  MarketingCloudSdk.requestSdk { mc in
    mc?.trackMessageOpened(inboxMessage)
  }
  // Your selection handling
}
```
