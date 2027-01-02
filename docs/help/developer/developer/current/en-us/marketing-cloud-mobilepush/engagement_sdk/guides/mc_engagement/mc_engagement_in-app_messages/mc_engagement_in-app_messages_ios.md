---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e307f58f7058a25a2c494c6bdac10bca4d7a85f4fdf3d3f61819492b85ae68d3
title: Implement In-App Messaging on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca5e8da9f98976d50805a981213b760c59619c4e6f2ead59dd31782c50bf62be
products:
  - Marketing Cloud Engagement
---
# Implement In-App Messaging on iOS

The SDK offers features that extend in-app messaging support for iOS. Set event delegates, track message lifecycle, control message display, customize fonts, and configure push permissions to create a tailored experience for your app users.

## Event Delegate

[Set an event delegate](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_set_event_delegate.md) to receive notifications about the in-app message display lifecycle. By implementing the event delegate, you can track when messages are shown or closed, control whether messages can be displayed based on the state of your app, and manage the view hierarchy when messages appear.

## Track View States

[Track message view states](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_track_view_states.md) by implementing delegate methods that notify your app when an in-app message appears or closes. Use these methods to pause or resume animations, update UI state, track analytics, and manage app behavior based on message visibility.

## Control Message Display

[Prevent or delay message display](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_prevent_delay_display.md) by using the `shouldShow` method. Control when in-app messages appear based on the state of your app, such as during loading processes or sign-in flows. Capture message data to display messages later when your app is ready.

## Customize Fonts

[Customize the font face](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_customize_fonts.md) used in in-app messages to match your app's branding. Override the default system font for titles, body text, buttons, and tertiary text labels by passing a valid font name to the SDK.

## Push Permission Authorization

[Configure push permission authorization](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_configure_push_permission.md) for Push Primers, which are in-app messages that educate users about the benefits of push notifications. Control which specific push notification permissions are requested when users interact with a Push Primer, such as alerts, sounds, or badges.
