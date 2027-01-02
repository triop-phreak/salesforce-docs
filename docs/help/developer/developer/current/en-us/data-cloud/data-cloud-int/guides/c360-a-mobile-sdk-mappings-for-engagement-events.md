---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 806bd6b1886f1d32698c61804095d9cbb397a4c1ccd1f6902786b308b5f1d6be
title: Mobile SDK Mapping for Engagement Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-mobile-sdk-mappings-for-engagement-events.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mobile-sdk-mappings-for-engagement-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f45928e0ef0445b067945ac659bc0b65e4d9f2a25aab1d115647c1f23527137
products:
  - Data 360
---
# Mobile SDK Mapping for Engagement Events

Use these mapping recommendations for Mobile SDK Engagement Events. The three interaction subclasses are Catalog, Order, and Cart.

## DMO Setup

Before starting Mobile SDK Engagement Event mapping, create custom attributes for these data model objects (DMOs).

| DMO                              | Custom Attribute                        | Data Type |
| -------------------------------- | --------------------------------------- | --------- |
| Shopping Cart Product Engagement | Shopping Cart Product DateTime          | dateTime  |
| Sales Order Product Engagement   | Sales Order Product Engagement DateTime | dateTime  |
| Sales Order Product Engagement   | Catalog Object Type                     | text      |
| Sales Order Product Engagement   | currency                                | text      |
| Engagement                       | Source Page Type                        | text      |
| Product Browse Engagement        | Source Page Type                        | text      |
| Product Order Engagement         | Source Page Type                        | text      |

## Catalog

A catalog event has an interactionName that can include any of these values.

- ViewCatalogObject
- ViewCatalogObjectDetail
- QuickViewCatalogObject
- ShareCatalogObject
- ReviewCatalogObject
- CommentCatalogObject
- FavoriteCatalogObject

| DLO Field           | Data Type | Required | DMO Object                | DMO Field               |
| ------------------- | --------- | -------- | ------------------------- | ----------------------- |
| eventId             | text      | Yes      | Engagement                | Engagement Id           |
| dateTime            | dateTime  | Yes      | Engagement                | Engagement DateTime     |
| eventType           | text      | Yes      |                           |                         |
| sessionId           | text      | Yes      |                           |                         |
| deviceId (CookieId) | text      | Yes      | Engagement                | Individual              |
| category            | text      | Yes      |                           |                         |
| interactionName     | text      | Yes      | Product Browse Engagement | Engagement Type         |
| pageView            | text      | No       |                           |                         |
| sourceChannel       | text      | No       | Product Browse Engagement | Engagement Channel Type |
| sourceLocale        | text      | No       | Product Browse Engagement | Device Locale           |
| sourcePageType      | text      | No       | Product Browse Engagement | Source Page Type        |
| sourceUrl           | text      | No       | Product Browse Engagement | Product View URL        |
| sourceUrlReferrer   | text      | No       | Product Browse Engagement | Referrer URL            |
| type                | text      | Yes      | Product Browse Engagement | Product Category        |
| id                  | text      | Yes      | Product Browse Engagement | Product                 |

## Order

An order event has an interactionName that can include any of these values.

- Purchase
- Preorder
- Cancel
- Ship
- Deliver
- Return

| DLO Field           | Data Type | Required | DMO Object               | DMO Field                |
| ------------------- | --------- | -------- | ------------------------ | ------------------------ |
| eventId             | text      | Yes      | Engagement               | Engagement Id            |
| dateTime            | dateTime  | Yes      | Engagement               | Engagement DateTime      |
| eventType           | text      | Yes      |                          |                          |
| sessionId           | text      | Yes      |                          |                          |
| deviceId (CookieId) | text      | Yes      | Engagement               | Individual               |
| category            | text      | Yes      |                          |                          |
| interactionName     | text      | Yes      | Product Order Engagement | Product Order Event Type |
| pageView            | text      | No       |                          |                          |
| sourceChannel       | text      | No       | Engagement               | Engagement Channel Type  |
| sourceLocale        | text      | No       | Engagement               | Device Locale            |
| sourcePageType      | text      | No       | Source Page Type         | Create custom attribute  |
| sourceUrl           | text      | No       | Engagement               | Link URL                 |
| sourceUrlReferrer   | text      | No       | Engagement               | Referrer URL             |
| orderId             | text      | Yes      | Product Order Engagement | External Record Id       |
| orderTotalValue     | number    | No       | Product Order Engagement | Net Order Amount         |
| orderCurrency       | text      | No       | Product Order Engagement | Currency                 |

## Order Item

| DLO Field         | Data Type | Required | DMO Object                     | DMO Field                               |
| ----------------- | --------- | -------- | ------------------------------ | --------------------------------------- |
| eventId           | text      | Yes      |                                |                                         |
| dateTime          | dateTime  | Yes      | Sales Order Product Engagement | Sales Order Product Engagement DateTime |
| eventType         | text      | Yes      |                                |                                         |
| sessionId         | text      | Yes      |                                |                                         |
| deviceId          | text      | Yes      |                                |                                         |
| category          | text      | Yes      |                                |                                         |
| catalogObjectType | text      | Yes      | Sales Order Product Engagement | Catalog Object Type                     |
| catalogObjectId   | text      | Yes      | Sales Order Product Engagement | Product                                 |
| quantity          | number    | No       | Sales Order Product Engagement | Ordered Quantity                        |
| price             | number    | No       | Sales Order Product Engagement | Total Line Amount                       |
| currency          | text      | No       | Sales Order Product Engagement | Currency                                |
| orderEventId      | text      | Yes      | Sales Order Product Engagement | Product Order Engagement                |

## Cart

A cart event has an interactionName that can include any of these values.

- AddToCart
- RemoveFromCart
- ReplaceCart

| DLO Field         | Data Type | Required | DMO Object               | DMO Field                |
| ----------------- | --------- | -------- | ------------------------ | ------------------------ |
| eventId           | text      | Yes      | Engagement               | Engagement Id            |
| dateTime          | dateTime  | Yes      | Engagement               | Engagement DateTime      |
| eventType         | text      | Yes      |                          |                          |
| sessionId         | text      | Yes      |                          |                          |
| deviceId          | text      | Yes      | Shopping Cart Engagement | Individual               |
| category          | text      | Yes      |                          |                          |
| interactionName   | text      | Yes      | Shopping Cart Engagement | Shopping Cart Event Type |
| pageView          | text      | No       |                          |                          |
| sourceChannel     | text      | No       | Engagement               | Engagement Channel Type  |
| sourceLocale      | text      | No       | Engagement               | Device Locale            |
| sourcePageType    | text      | No       | Engagement               | Source Page Type         |
| sourceUrl         | text      | No       | Engagement               | Link URL                 |
| sourceUrlReferrer | text      | No       |                          | Referrer URL             |

## Cart Item

A cart item event is extracted from a parent cart event and represents the items contained in a user’s shopping cart.

| DLO Field         | Data Type | Required | DMO Object                       | DMO Field                      |
| ----------------- | --------- | -------- | -------------------------------- | ------------------------------ |
| eventId           | text      | Yes      |                                  |                                |
| dateTime          | dateTime  | Yes      | Shopping Cart Product Engagement | Shopping Cart Product DateTime |
| eventType         | text      | Yes      |                                  |                                |
| sessionId         | text      | Yes      |                                  |                                |
| deviceId          | text      | Yes      |                                  |                                |
| category          | text      | Yes      |                                  |                                |
| catalogObjectType | text      | Yes      | Shopping Cart Product Engagement | Product Category               |
| catalogObjectId   | text      | Yes      | Shopping Cart Product Engagement | Product                        |
| quantity          | number    | No       | Shopping Cart Product Engagement | Product Quantity               |
| price             | number    | No       | Shopping Cart Product Engagement | Product Price                  |
| currency          | text      | No       | Shopping Cart Product Engagement | Currency                       |
| cartEventId       | text      | Yes      | Shopping Cart Product Engagement | Shopping Cart Engagement       |

## DMO Mapping of a Data Stream

| DLO               | DMO                              |
| ----------------- | -------------------------------- |
| Identity          | Individual                       |
| Catalog Events    | Product Browse Engagement        |
| Cart Events       | Shopping Cart Engagement         |
| Cart Events Items | Shopping Cart Product Engagement |
| Order Events      | Product Order Engagement         |
| Order Event Items | Sales Order Product Engagement   |

## Data Model Relationships

After mapping the Mobile SDK for Engagement Events, set up data model relationships using these examples.

Shopping Cart Product Engagement

![A Screenshot Showing Shopping Cart Product Engagement](https://developer.salesforce.com/docs/media/data-cloud-int/sales_cart_product_engagement.png)

Sales Order Product Engagement

![A Screenshot Showing Sales Order Product Engagement](https://developer.salesforce.com/docs/media/data-cloud-int/sales_order_product_engagement.png)

Shopping Cart Engagement

![A Screenshot Showing Shopping Cart Engagement](https://developer.salesforce.com/docs/media/data-cloud-int/shopping_cart_engagement.png)

Product Browse Engagement

![A Screenshot Showing Product Browse Engagement](https://developer.salesforce.com/docs/media/data-cloud-int/product_browse_engagement.png)

Product Order Engagement

![A Screenshot Showing Product Order Engagement](https://developer.salesforce.com/docs/media/data-cloud-int/product_order_engagement.png)
