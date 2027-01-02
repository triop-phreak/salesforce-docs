---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5bb8d95ee88502393726ba1608a865a673598a0aa03fd1301681d8a1b68eb49
title: Track Cart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_analytics/mc_engagement_analytics_ios_recommendations_integrate_cart_track.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_analytics_ios_recommendations_integrate_cart_track.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 621004c0cd7853e2eb3a23302f91c6da60d066722732c9dd217927e723f8cb73
products:
  - Marketing Cloud Engagement
---
# Track Cart

To track the contents of an in-app shopping cart, use the `trackCartContents` method.

For more information about using this method with Einstein Recommendations, see _Salesforce Help_: [Track Items in Cart](https://help.salesforce.com/articleView?id=mktg.mc_ctc_track_cart.htm).


**SDK v10+**


For SDK version 10 and later, use this example.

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


**SDK v8**


For SDK version 8, use this example.

```swift
SFMCSdk.requestPushSdk { mp in
  let cartItem = mp.cartItemDictionary(
    price:  1.10,
    quantity: 1,
    item: "123456",
    uniqueId: "uniqueId_123456"
  )
  let cart = mp.cartDictionary(cartItem: [cartItem])
  mp.trackCartContents(cart!)
}
```


**SDK v7**


For SDK version 7, use this example.

```swift
let cartItem = MarketingCloudSDK.sharedInstance().sfmc_cartItemDictionary(
  withPrice: 1.10,
  quantity: 1,
  item: "123456",
  uniqueId: "uniqueId_123456"
)
let cart = MarketingCloudSDK.sharedInstance().sfmc_cartDictionary(
  withCartItemDictionaryArray: [cartItem!]
)
MarketingCloudSDK.sharedInstance().sfmc_trackCartContents(cart!)
```


