---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30f4fd72b744b43f7d14c7d34eb822cba4e05fa43258dfec9bfd1b274937ee8c
title: Implement In-App Messaging on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb29bdb40036ad4b802720839964778b14fba5397331a30d0c59198739529187
products:
  - Marketing Cloud Engagement
---
# Implement In-App Messaging on Android

The SDK offers features that extend in-app messaging support for Android. Register event listeners, track message lifecycle, control message display, customize fonts, and set status bar colors to create a tailored experience for your app users.

## Button Actions

[Implement required methods for button actions](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_button_action_methods.md) to handle Web URL and App URL actions in in-app messages. Configure the SDK with a `UrlHandler` to control what happens when users tap buttons on in-app messages.

## Event Listener

[Register an event listener](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_events_listen.md) to control aspects of message display and get information about the in-app message display lifecycle. After the SDK initializes, register your event listener with `InAppMessageManager` to receive callbacks for message events.

## Track View States

[Track message view states](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_track_view_states.md) by implementing callback methods that notify your app when an in-app message is shown or closed. Use these methods to manage the activity stack for your app and respond to views appearing or disappearing.

## Control Message Display

[Prevent or delay message display](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_prevent_delay_display.md) by returning `false` from the `shouldShowMessage` method. Control when in-app messages appear based on the state of your app, such as during loading processes or sign-in flows. Capture message data to display messages later when your app is ready.

## Customize Fonts

[Customize the font](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_customize_fonts.md) for in-app messages to match the branding of your app. Override the default system font for titles, body text, and button labels by passing a valid TypeFace to the SDK.

## Status Bar Color

[Set a custom status bar color](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_android_set_status_bar.md) for in-app messages. The SDK doesn't inherit the status bar color for your app automatically. Define a custom color that the SDK applies on Android Lollipop and newer versions.
