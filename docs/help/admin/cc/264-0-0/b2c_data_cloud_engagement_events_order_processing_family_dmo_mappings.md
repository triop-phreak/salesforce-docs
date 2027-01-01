---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dac1ec1c64152e6e45d62bb7a0db90b63c5c5dff216f95ab463548c54db17cb1
title: Order Processing Family
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_order_processing_family_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_order_processing_family_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44ebe703a353c17af9f29f6be853978e490a35b4630af03c3f87dd238b97c236
description: Order Processing interactions capture when B2C Commerce orders are successfully processed and accepted (order-accepted). This interaction maps to ProductOrderEngagement DMO for order completion events, and can also update customer profile data through Individual and ContactPoint objects.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Order Processing Family

Order Processing interactions capture when B2C Commerce orders are successfully processed and accepted (`order-accepted`). This interaction maps to ProductOrderEngagement DMO for order completion events, and can also update customer profile data through Individual and ContactPoint objects.

This interaction uses the Server2Server integration type.

## ProductOrderEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `adjustedTotal​ProductAmount` | `AdjustedTotal​ProductAmount` | Optional | Total adjusted amount (subtracting for coupons and promotions) for the products on the order |
| `cartId` | `ShoppingCartId` | Optional | ID of the shopping cart used for the order |
| `currency` | `CurrencyId` | Optional | Currency of the order, in 3-character ISO 4217 format |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `Engagement​DateTm` | Required | Date/time of order engagement |
| `deviceId` | `IndividualId` | Required | Identifier of the device sending the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a universally unique identifier (UUID) |
| `eventType` | `Engagement​TypeId` | Required | Order event type |
| `id` | `SalesOrderId` | Optional | Unique ID of the order |
| `interactionName` | `EngagementChannel​ActionId` | Required | User interaction the event describes (order-accepted) |
| `siteId` | `WebsiteId` | Required | Identifier for the client sending the event |
| `sourceLocale` | `DeviceLocaleId` | Optional | Locale associated with the event |
| `sourceUrl​Referrer` | `ReferrerURL` | Optional | Referrer URL of the source page |
| `totalProduct​Amount` | `TotalProduct​Amount` | Optional | Total amount for the products on the order, not taking into account adjustments |
| `webStoreId` | `WebStoreId` | Optional | Web store associated with the event |