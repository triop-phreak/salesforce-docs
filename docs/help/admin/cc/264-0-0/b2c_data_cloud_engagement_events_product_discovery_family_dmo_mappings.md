---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01be66324cf535d3f03ce2976e6a1edb4ce0b8286974b6b3698365462daf9810
title: Product Discovery Family
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_product_discovery_family_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_product_discovery_family_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f210c0b63f58235e60c2d342891793b49dc4ac53809a61e1180a926a35898f6
description: "Product Discovery interactions capture when B2C Commerce customers perform product searches (search), view product detail pages (catalog-object-view-start), and see product impressions (catalog-object-impression). These interactions map to two DMOs: WebSearchEngagement for search activities, and ProductBrowseEngagement for product viewing and browsing."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Discovery Family

Product Discovery interactions capture when B2C Commerce customers perform product searches (`search`), view product detail pages (`catalog-object-view-start`), and see product impressions (`catalog-object-impression`). These interactions map to two DMOs: WebSearchEngagement for search activities, and ProductBrowseEngagement for product viewing and browsing.

The `search` interaction uses WebSearchEngagement DMO. The `catalog-object-view-start` and `catalog-object-impression` interactions both use ProductBrowseEngagement DMO with different values in the EngagementChannelActionId field. The `search` interaction uses the Server2Server integration type, while `catalog-object-view-start` and `catalog-object-impression` use the Browser2Server integration type.

## WebSearchEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `categoryId` | `WebsiteCatalog​CategoryId` | Optional | If the search is for a product category search, the category identifier |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `Engagement​DateTm` | Required | Date/time of search engagement |
| `deviceId` | `IndividualId` | Required | Identifier of the device sending the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a universally unique identifier (UUID) |
| `eventStatus` | `EngmtChannel​ActionStatus` | Optional | Resulting status of the event, either success or failure |
| `eventType` | `Engagement​TypeId` | Required | Search event type |
| `interactionName` | `EngagementChannel​ActionId` | Required | User interaction the event describes |
| `originalSearchQuery` | `OriginalSearchQueryText` | Optional | Search string the user enters before selecting a search suggestion |
| `resultsReturned​Quantity` | `ResultsReturned​Quantity` | Optional | Total number of results returned by the search, independent of pagination |
| `searchQuery` | `SearchQueryText` | Optional | Search string the user runs, either entered directly or selected from a suggestion |
| `searchResultId` | `SearchResultId` | Optional | Identifier used to associate search to search results across events |
| `searchType` | `WebSearchType` | Optional | Any number of search modifiers that the user selects, comma delimited |
| `siteId` | `WebsiteId` | Required | Identifier for the client sending the event |
| `sortType` | `WebSearch​SortType` | Optional | Type of sort that the user requests |
| `sourceLocale` | `DeviceLocaleId` | Optional | Locale associated with the event |
| `webStoreId` | `WebStoreId` | Required | Web store associated with the event |

## ProductBrowseEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `browserName` | `BrowserName` | Optional | Name of the browser used for the event |
| `browserVersion` | `BrowserVersion​Number` | Optional | Version of the browser used for the event |
| `categoryId` | `ProductCategory​Name` | Optional | Unique identifier of the category of the catalog object |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `Engagement​DateTm` | Required | Date/time of product engagement |
| `deviceId` | `IndividualId` | Required | Identifier of the device sending the event |
| `deviceModel` | `DeviceModelName` | Optional | Model of the device used for the event |
| `deviceVendor` | `DeviceVendor​Name` | Optional | Vendor such as manufacturer of the device used for the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a UUID |
| `eventStatus` | `EngmtChannel​ActionStatus` | Optional | Resulting status of the event, either success or failure |
| `eventType` | `Engagement​TypeId` | Required | Type of product engagement |
| `id` | `ProductId` | Required | Unique identifier of the catalog object |
| `interactionName` | `EngagementChannel​ActionId` | Required | User interaction the event describes |
| `osName` | `OSName` | Optional | Operating system name of the device used for the event |
| `osVersion` | `OSModelName` | Optional | Operating system version of the device used for the event |
| `screenHeight` | `ScreenHeight​PixelsQuantity` | Optional | Height of the screen on which the event occurred, in pixels |
| `screenWidth` | `ScreenWidth​PixelsQuantity` | Optional | Width of the screen on which the event occurred, in pixels |
| `searchResultId` | `SearchResultId` | Optional | Identifier used to associate search to search results across events |
| `siteId` | `WebsiteId` | Required | Identifier for the client sending the event |
| `sourcePageName` | `PageName` | Optional | Name of the page on which the event occurred |
| `sourceUrl` | `PageURL` | Optional | URL of the page on which the event occurred |
| `sourceUrl​Referrer` | `ReferrerURL` | Optional | Referrer URL of the source page |
| `webStoreId` | `WebStoreId` | Optional | Web store associated with the event |