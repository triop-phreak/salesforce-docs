---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ade2084df03f43d1592c08014d60b865ad77da8ff9696cc5ac3b32bb3b529c51
title: Track Message View States
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_ios_track_view_states.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_track_view_states.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09668ae16067895afa3f17286d6b8b86ca95516da5dbe841d9f40c32e213fefc
products:
  - Marketing Cloud Engagement
---
# Track Message View States

Track when in-app messages are opened and closed by implementing delegate methods. These methods notify your app when an in-app message appears or closes. Use this information to manage the view hierarchy for your app and to respond to lifecycle events.

In-app messages are shown as the top view controller in the hierarchy of your app. Use these delegate methods to:

- Pause or resume animations when messages appear or disappear
- Update UI state when the view hierarchy changes
- Track analytics about message display
- Manage app behavior based on message visibility


**SDK v11**


Use this code to track message view states in version 11 of the SDK for iOS.

The SDK supports the [didShow and didClose](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessageeventdelegate.html) methods.

```swift
func didShow(inAppMessage message: InAppMessageDetails) {
    // message shown
}

func didClose(inAppMessage message: InAppMessageDetails, action: InAppMessageCloseAction) {
    // message closed
}
```


**SDK v10 or Lower**


Use this code to track message view states in version 10 or lower of the SDK for iOS.

```swift
func sfmc_didShow(inAppMessage message: [AnyHashable : Any]) {
  // message shown
}

func sfmc_didClose(inAppMessage message: [AnyHashable : Any]) {
  // message closed
}
```


