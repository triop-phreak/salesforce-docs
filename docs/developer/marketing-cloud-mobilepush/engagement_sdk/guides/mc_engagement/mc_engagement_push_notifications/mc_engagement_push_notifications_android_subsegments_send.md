---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36c5adf90be303f15ced12be0955eee0393809e3a5811d3d588816de2eb102ca
title: Notification Segmentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_android_subsegments_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_android_subsegments_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b827e77fd9e3816a7a2e2dd1fe0cae6a1d30681f5cda78dc2478da8142540b0
products:
  - Marketing Cloud Engagement
---
# Notification Segmentation

Deliver location messages to a subset of your audience by using the Android SDK. For example, when a mobile device enters a geofence or is close to a Bluetooth beacon, the SDK can prompt a callback to your mobile app. The app then assesses whether to display a message. For example, you can use segmentation in these use cases:

- Show the message if the user’s preferred store location is within the geofence region.
- Show the message if the user has items in the app shopping cart and if the message has an `"abandonedCart":"true"` custom key.
- Show the message only when the store is open based on the app’s store location list and the region and local time.
- Don’t show messages if the user isn’t logged in to the app.
- Show specific messages based on the user’s customer profile. For example, customers who are coffee lovers get messages about coffee, but customers who prefer pastries receive a message to "buy coffee” when they’re in the shop.

Provide an implementation of [ShouldShowNotificationListener](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/-should-show-notification-listener/index.html) to the [NotificationManager](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushfeaturemodule/com.salesforce.marketingcloud.pushfeature.notifications/-notification-manager/index.html). When you implement `shouldShowNotification`, you can access all information about the triggering message, including region data for geofence and beacon triggers.

This example shows how to target only Gold loyalty-tier customers for delivery of a message. The marketer sets the custom key `loyaltyLevel` to `gold` while creating the location message.


**SDK v8+**


```java
SFMCSdk.requestSdk { sdk ->
  sdk.mp {
    it.notificationManager.setShouldShowNotificationListener { message ->
      val messageLoyaltyLevel = message.customKeys["loyaltyLevel"]
      val customerLoyaltyLevel = it.registrationManager.attributes["loyaltyLevel"]

      messageLoyaltyLevel == "gold" && customerLoyaltyLevel == "gold"
    }
  }
}
```


**SDK v7**


```java
MarketingCloudSdk.requestSdk { sdk ->
  sdk.notificationManager.setShouldShowNotificationListener { message ->
    val messageLoyaltyLevel = message.customKeys()["loyaltyLevel"]
    val customerLoyaltyLevel = sdk.registrationManager.attributes["loyaltyLevel"]

    messageLoyaltyLevel == "gold" && customerLoyaltyLevel == "gold"
  }
}
```


