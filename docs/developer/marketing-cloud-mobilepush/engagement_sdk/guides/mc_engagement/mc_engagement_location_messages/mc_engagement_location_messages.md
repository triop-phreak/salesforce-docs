---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0435aabc6f6e33c2ec11a8123935acff2577976a3e7a125ff59ab03c0a0ee2e1
title: Location Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_location_messages/mc_engagement_location_messages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aad93617671c6c687ade97a822c808648493bbe373fc7c0d8d9e31fae30c9ec9
products:
  - Marketing Cloud Engagement
---
# Location Messages

Location messaging enables you to deliver targeted notifications to users based on their physical location. Using geofences and Bluetooth beacons, you can trigger messages when users enter specific geographic areas or come near beacon devices, creating contextual and personalized mobile experiences.

The Marketing Cloud SDK supports two types of location-based messaging:

- **Geofence Messaging** - Trigger notifications when users cross virtual boundaries around geographic locations
- **Beacon Messaging** - Trigger notifications when users come within proximity of Bluetooth beacon devices

## Key Features

The SDK provides location messaging capabilities that include:

- Caching geofence and beacon messages for offline delivery
- Background location monitoring for geofence triggers
- Proximity detection for beacon-based messaging
- Message segmentation to show location messages to specific user subsets
- Background refresh of location regions and messages
- Debug logging for troubleshooting location features

Location messaging requires user permission for location services and, for beacon messaging, Bluetooth permissions. Your Marketing Cloud Engagement admin must also enable your account with access to MobilePush and Location Services.

## Platform-Specific Implementation

[Implement location messaging on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_ios.md) to enable geofence and beacon features, configure background location updates, and segment location messages based on user attributes or app state.

[Implement location messaging on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_location_messages_android.md) to add geofence and beacon support with the required dependencies, permissions, and SDK configuration for location-based notifications.
