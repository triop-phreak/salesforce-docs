---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86f1dda4c3d55135cc1c40a4d621e460035e40f67d385cfdc6eb4842029b599d
title: Content Engagement Family
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_content_engagement_family_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_content_engagement_family_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d28fb85fd407442f2b592f16a4ed0dc117cfa13593b5b3cad45d8a78e848e2b5
description: Content Engagement captures a single interaction, page-view, recorded each time a shopper loads a B2C Commerce storefront page. This browser-side interaction maps to the WebsiteEngagement DMO using the Browser2Server integration type.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Content Engagement Family

Content Engagement captures a single interaction, `page-view`, recorded each time a shopper loads a B2C Commerce storefront page. This browser-side interaction maps to the WebsiteEngagement DMO using the Browser2Server integration type.

The `page-view` interaction populates the WebsiteEngagement DMO each time a shopper loads a storefront page. Because page views are captured client-side in the shopper's browser, this interaction uses the Browser2Server integration type.

## WebsiteEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `browserName` | `BrowserName` | Optional | Name of the browser used for the event |
| `browserVersion` | `BrowserVersion​Number` | Optional | Version of the browser used for the event |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `Engagement​DateTm` | Required | Date/time of page engagement |
| `deviceId` | `IndividualId` | Required | Identifier of the device sending the event |
| `deviceModel` | `DeviceModelName` | Optional | Model of the device used for the event |
| `deviceVendor` | `DeviceVendor​Name` | Optional | Vendor such as manufacturer of the device used for the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a universally unique identifier (UUID) |
| `eventStatus` | `EngmtChannel​ActionStatus` | Optional | Resulting status of the event, either success or failure |
| `eventType` | `Engagement​TypeId` | Required | Type of page interaction |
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