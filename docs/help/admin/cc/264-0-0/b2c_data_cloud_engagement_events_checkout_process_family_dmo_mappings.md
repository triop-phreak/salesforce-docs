---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 626b50244b2d554d43fa70b41edecc9d8f6464843e80c5361a7fe2fabec06d53
title: Checkout Process Family
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_checkout_process_family_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_checkout_process_family_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 494be256917662e04ab830d4354ea9f4a7483dbb65f377dff152868947f4de11
description: Checkout Process interactions capture when B2C Commerce customers initiate checkout (checkout-begin), progress through checkout stages (checkout-step), provide contact information (checkout-contact-info, deprecated), create accounts during checkout (checkout-user-register), and submit final orders (checkout-submit). These interactions map to WebsiteEngagement DMO for checkout events, plus Individual, ContactPointEmail, ContactPointPhone, and ContactPointAddress DMOs for customer data capture.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Checkout Process Family

Checkout Process interactions capture when B2C Commerce customers initiate checkout (`checkout-begin`), progress through checkout stages (`checkout-step`), provide contact information (`checkout-contact-info`, deprecated), create accounts during checkout (`checkout-user-register`), and submit final orders (`checkout-submit`). These interactions map to WebsiteEngagement DMO for checkout events, plus Individual, ContactPointEmail, ContactPointPhone, and ContactPointAddress DMOs for customer data capture.

The five checkout interactions share one WebsiteEngagement DMO structure, where the EngagementChannelActionId field identifies which checkout step each record represents. Because checkout events originate from server-side order processing, they use the Server2Server integration type.

## WebsiteEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `browserName` | `BrowserName` | Optional | Name of the browser used for the event |
| `browserVersion` | `BrowserVersion​Number` | Optional | Version of the browser used for the event |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `Engagement​DateTime` | Required | Date/time of checkout engagement |
| `deviceId` | `IndividualId` | Required | Identifier of the device sending the event |
| `deviceModel` | `DeviceModelName` | Optional | Model of the device used for the event |
| `deviceVendor` | `DeviceVendor​Name` | Optional | Vendor such as manufacturer of the device used for the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a universally unique identifier (UUID) |
| `eventStatus` | `EngagementChannel​ActionStatus` | Optional | Resulting status of the event, either success or failure |
| `eventType` | `Engagement​TypeId` | Required | Type of checkout interaction |
| `interactionName` | `EngagementChannel​ActionId` | Required | User interaction the event describes |
| `osName` | `OSName` | Optional | Operating system name of the device used for the event |
| `osVersion` | `OSModelName` | Optional | Operating system version of the device used for the event |
| `screenHeight` | `ScreenHeight​PixelsQuantity` | Optional | Height of the screen on which the event occurred, in pixels |
| `screenWidth` | `ScreenWidth​PixelsQuantity` | Optional | Width of the screen on which the event occurred, in pixels |
| `siteId` | `WebsiteId` | Required | Identifier for the client sending the event |
| `sourceLocale` | `DeviceLocaleId` | Optional | Locale associated with the event |
| `sourcePageName` | `PageName` | Optional | Name of the page on which the event occurred |
| `sourceUrl` | `PageURL` | Optional | URL of the page on which the event occurred |
| `sourceUrl​Referrer` | `ReferrerURL` | Optional | Referrer URL of the source page |