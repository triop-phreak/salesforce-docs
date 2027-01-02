---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07498b81b4b53db7204cb658b5e92a7d463b0e2b1db607964ef311a50b600932
title: Item Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.0/item-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 283fddf91f47dc5b93964bd2afac4274be2b75748bbdf501101279af686264b7
products:
  - Salesforce Personalization
---
# Item Reference

## Class Summary

| Class                                                         | Description                                                                                                                                                 |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`EVGArticle`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGArticle.md)                 | An article is content that is typically organized by category or keyword.                                                                                   |
| [`EVGBlog`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGBlog.md)                       | A blog is content that is typically presented as reverse chronologically sorted on a single topic.                                                          |
| [`EVGCategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGCategorizedItem.md) | Abstract class. A categorized item belongs to one or more categories.                                                                                       |
| [`EVGCategory`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGCategory.md)               | A category organizes other items and is contained in a hierarchy.                                                                                           |
| [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGItem.md)                       | Abstract base class. An item is something in a site or app that users can view or otherwise engage with. Typical examples are products, articles and blogs. |
| [`EVGLineItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGLineItem.md)               | A line item contains a single `EVGItem` subclass and the quantity that were ordered.                                                                        |
| [`EVGLocation`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGLocation.md)               | Location to associate with an Item, for example for filtering reasons if a product is only available in an area.                                            |
| [`EVGOrder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGOrder.md)                     | An order sent upon user checkout. The order contains a total purchase value and line items representing each product and quantity.                          |
| [`EVGProduct`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGProduct.md)                 | A product is an item that can be sold to users. Products can be added to `EVGLineItem` objects when they have been ordered by the user.                     |
| [`EVGReview`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGReview.md)                   | A user-created review of an item.                                                                                                                           |
| [`EVGTag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGTag.md)                         | Additional tags about an item such as Brand for products or Author and Keywords for articles.                                                               |

## Constant Summary

| Constant                                                    | Description                                                    |
| ----------------------------------------------------------- | -------------------------------------------------------------- |
| [`EVGPromotionState`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGPromotionState.md) | Modifies how items will be selected and ordered for promotion. |
| [`EVGTagType`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/item-references/EVGTagType.md)               | Specifies which type a tag belongs to.                         |
