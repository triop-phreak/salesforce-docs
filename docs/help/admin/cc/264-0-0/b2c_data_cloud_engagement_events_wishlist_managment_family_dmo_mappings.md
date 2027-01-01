---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2df5d408556a3e70368eed028f5ab990d2a8469f2109a675974e560574cbdcf8
title: Wishlist Management Family
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_wishlist_managment_family_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_wishlist_managment_family_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87c7250e158139ea58e007ccfaaea55b1a9feb63d38a3582abc810c772b6440a
description: Wishlist Management interactions capture when B2C Commerce customers save products for later (wish-list-add) and remove items from their wishlist (wish-list-remove). These interactions map to WebsiteEngagement DMO for wishlist interactions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Wishlist Management Family

Wishlist Management interactions capture when B2C Commerce customers save products for later (`wish-list-add`) and remove items from their wishlist (`wish-list-remove`). These interactions map to WebsiteEngagement DMO for wishlist interactions.

Both interactions use the same DMO structure. The EngagementChannelActionId field stores the specific interaction type. These interactions use the Server2Server integration type.

## WebsiteEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `Engagement​DateTm` | Required | Date/time of wishlist engagement |
| `deviceId` | `IndividualId` | Required | Identifier of the device sending the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a universally unique identifier (UUID) |
| `eventStatus` | `Engmt​Channel​Action​Status` | Optional | Resulting status of the event, either success or failure |
| `eventType` | `Engagement​TypeId` | Required | Type of wishlist interaction |
| `interactionName` | `EngagementChannel​ActionId` | Required | User interaction that the event describes (add/remove) |
| `siteId` | `WebsiteId` | Required | Identifier for the client sending the event |
| `sourceLocale` | `DeviceLocaleId` | Optional | Locale associated with the event |
| `sourcePageName` | `PageName` | Optional | Name of the page on which the event occurred |
| `sourceUrl` | `PageURL` | Optional | URL of the page on which the event occurred |
| `sourceUrl​Referrer` | `ReferrerURL` | Optional | Referrer URL of the source page |