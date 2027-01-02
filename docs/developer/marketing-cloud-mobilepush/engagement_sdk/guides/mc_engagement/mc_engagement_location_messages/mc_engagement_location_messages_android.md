---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77751855aa298e73719798e44681e75ce696bc46ead0a799e44306fcd0256280
title: Implement Location Messaging on Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages_android.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37c9b117e698126476964eb246c63652accfc20fd05db0d00cc54d07b81d3a69
products:
  - Marketing Cloud Engagement
---
# Implement Location Messaging on Android

The Salesforce Engagement SDK for Android uses the location capabilities of your customer's device to trigger location-based notifications. The SDK caches geofence messages and displays them when a device crosses a geofence boundary. Enable geofences and beacons to deliver targeted, location-aware experiences for your app users.

To successfully use this functionality, your Marketing Cloud Engagement admin must enable your account with access to MobilePush and Location Services. You must also obtain user permission for location services.

## Add Geofences

[Add geofence support](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android_geofence_add.md) to trigger location-based notifications when users cross geofence boundaries. Configure dependencies, permissions, and SDK initialization to enable geofence messaging.

## Add Beacons

[Add beacon support](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android_beacon_add.md) to trigger proximity-based notifications when users come near Bluetooth beacons. Configure AltBeacon dependencies, permissions, and SDK initialization to enable beacon messaging.

## Enable Beacon Debug Logging

[Enable debug logging for beacons](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android_beacon_debug_enable.md) to troubleshoot beacon-related issues. Use AltBeacon's LogManager class to route logs through the Engagement MCLogListener interface.
