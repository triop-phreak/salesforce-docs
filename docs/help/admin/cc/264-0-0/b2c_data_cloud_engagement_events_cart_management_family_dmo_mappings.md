---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b1bb6737e130707b2e8b64ae7f671fa3d275f0d604371ab4065c92e25d4f6ec
title: Cart Management Family DMO Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_cart_management_family_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_cart_management_family_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45e0ca3550ee5c877d67fde68378e38285d1fa8cb8a24cd9c8dee61ec336bf70
description: "Cart Management interactions capture when B2C Commerce customers add products to their shopping cart (cart-add), remove products from their cart (cart-remove), or modify quantities and product options (cart-update). These interactions map to two DMOs: ShoppingCartEngagement for the cart-level event and ShoppingCartProductEngagement for individual product line items."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Cart Management Family DMO Mappings

Cart Management interactions capture when B2C Commerce customers add products to their shopping cart (`cart-add`), remove products from their cart (`cart-remove`), or modify quantities and product options (`cart-update`). These interactions map to two DMOs: ShoppingCartEngagement for the cart-level event and ShoppingCartProductEngagement for individual product line items.

All three interactions use the same DMO structure. The EngagementChannelActionId field stores the specific interaction type (`cart-add`, `cart-remove`, `cart-update`). These interactions use the Server2Server integration type.

## ShoppingCartEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `currency` | `CurrencyId` | Optional | Currency of the cart, in 3-character ISO 4217 format |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `Engagement​DateTm` | Required | Date and time of customer engagement |
| `deviceId` | `IndividualId` | Required | Identifier of the device sending the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a universally unique identifier (UUID) |
| `eventType` | `Engagement​TypeId` | Required | Set to "cart" |
| `interactionName` | `EngagementChannel​ActionId` | Required | User interaction the event describes (cart-add, cart-remove, cart-update) |
| `siteId` | `WebsiteId` | Required | Identifier for the client sending the event |
| `sourceLocale` | `DeviceLocaleId` | Optional | Locale associated with the event |
| `sourcePageId` | `PageId` | Optional | Identifier of the page on which the event occurred |
| `sourceUrl​Referrer` | `ReferrerURL` | Optional | Referrer URL of the source page |
| `webStoreId` | `WebStoreId` | Optional | Web store associated with the event |

## ShoppingCartProductEngagement DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `adjustedTotal​ProductAmount` | `AdjustedTotal​ProductAmount` | Optional | Adjusted amount (that is, accounting for promotions) of the products for the entire line item (adjusted unit price \* quantity) |
| `cartEventId` | `ShoppingCart​EngagementId` | Required | Event ID of the Cart event associated with this cartItem event |
| `catalogObjectId` | `ProductId` | Optional | Unique identifier of the catalog object such as a product |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `LastModified​Date` | Required | When the cart item was last modified |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a UUID |
| `eventType` | `EngagementType` | Required | Type of engagement (cart item) |
| `imageUrl` | `ProductImageURL` | Optional | URL of the image that is used when reporting on the product |
| `lineItemId` | `ShoppingCart​ProductId` | Optional | Unique identifier of the line item for the cart |
| `name` | `ShoppingCartProduct​ItemName` | Optional | Name of the product |
| `price` | `ProductPrice` | Optional | List price of each item |
| `quantity` | `ProductQuantity` | Optional | Absolute quantity of the line item, after the event, specified by lineItemId |
| `totalProduct​Amount` | `ProductAmount` | Optional | Amount of the products for the entire line item (price book unit price \* quantity), not taking into account adjustments |