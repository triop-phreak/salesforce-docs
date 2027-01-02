---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef481e721936573e6de8d0e8780885fd3e3a2170ba203ff3c09e2dff4214ee6a
title: Data Protection and Privacy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_data_protection_privacy.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_data_protection_privacy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a06f2e2f2f43fe4c4d6f80f47df667af2818cede26fbec6d3380c1f961cbcf4
products:
  - Marketing Cloud Engagement
---
# Data Protection and Privacy

The Engagement SDK helps you comply with data protection regulations, such as the European Union’s General Data Protection Regulation (GDPR).

The SDK supports three privacy modes that affect your app’s ability to send messages and collect data:

- [Right to be Forgotten](#right-to-be-forgotten)
- [Restriction of Processing](#restriction-of-processing)
- [Do Not Track](#do-not-track)

**note:** These data protection and privacy features are available only in Marketing Cloud Engagement.

## Right to Be Forgotten

Use Right to Be Forgotten mode when a contact requests that you remove all their data from Marketing Cloud Engagement. This mode marks a contact, identified by the SDK’s [contact key string](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_determine_key_strategy.md), as `forgotten`. This setting prevents data collection from that contact and blocks messages to them.

**note:** By default, this suppression lasts for 14 days. You can configure the suppression period in Contact Builder in Marketing Cloud Engagement. At the end of the suppression period, Marketing Cloud Engagement permanently deletes the contact data.

The SDK restricts all functionality after it receives the first Right to Be Forgotten mode change for a contact from the server. The SDK receives this change through a silent push notification or when your app enters the foreground.

Right to Be Forgotten mode disables these functions for that contact for the life of your app:

- Push notifications
- Analytics tracking
- Inbox messaging
- Geofence and beacon messaging
- Configuration changes

When a contact deletes and reinstalls your app on their device, they move out of Right to Be Forgotten mode.

## Restriction of Processing

Restriction of Processing mode marks a contact, identified by the SDK’s contact key string, as restricted from data processing.

Restriction of Processing mode restricts these data operations for the contact:

- Modifying information
- Deleting information
- Changing registration state
- Sending pushes
- Creating inbox messages
- Processing Analytics

The SDK restricts all functionality after it receives a Restriction of Processing mode change for a contact. This mode completely disables these functions when the contact is in a restricted state:

- Push notifications
- Analytics tracking
- Inbox messaging
- Geofence and beacon messaging
- Configuration changes

When the contact moves out of the restriction state, the SDK receives notification through a silent push notification or when your app enters the foreground. The SDK automatically reconfigures itself based on your last-used configuration settings.

## Do Not Track

Do Not Track mode marks a contact, identified by the SDK’s contact key string, as restricted from tracking activities. This setting restricts data operations that collect or act on Personally Identifiable Information (PII).

When a contact moves to Do Not Track mode, the SDK restricts functionality after it receives the first mode change from the server through a silent push notification or when your app enters the foreground.

This mode completely disables behavioral analytic tracking, geofences, and beacons. Push notifications and inbox functionality continue to work. In the Do Not Track state, the SDK can still track message delivery receipts and changes in registration attributes, such as tags and attributes.

Behavioral analytic tracking includes these events:

- User events
- Message open events
- App open and close events

When the contact moves out of the Do Not Track state, the SDK receives notification through a silent push notification or when your app enters the foreground. The SDK automatically reconfigures itself based on your last-used configuration settings.

## Prepare for Data Privacy Compliance

All recent versions of the SDK include the architecture required to enable data compliance functionality. Version 5.5.0 and later of the SDK for Android and version 5.1.0 and later of the SDK for iOS include this functionality. If your app uses an earlier version of the SDK, upgrade it.

In iOS apps, enable background refresh to ensure that silent pushes work as expected. For more information on data protection, see [iOS Data Protection](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_data_protection.md).

## See Also

- [Salesforce Privacy](https://www.salesforce.com/privacy/overview/)
