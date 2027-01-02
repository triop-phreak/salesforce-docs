---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daf8c862877261f6ed54d61abb311ba44c2572010ffc3672cfc06afbbb1cbbd9
title: Item Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.1/item-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 749e538426d01627fe1ca705771b933de4595075b74b22d76549e6688f5bc527
products:
  - Salesforce Personalization
---
# Item Reference

**Package**: `com.evergage.android.promote`

## Class Summary

| Class                                                  | Description                                                                                                   |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| [`Article`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/article.md)                 | An article is content that is typically organized by category or keyword.                                     |
| [`Blog`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/blog.md)                       | A blog is content that is typically presented as reverse chronologically sorted on a single topic.            |
| [`CategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/categorizeditem.md) | Abstract class.                                                                                               |
| [`Category`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/category.md)               | A category organizes other items and is contained in a hierarchy.                                             |
| [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/item.md)                       | Abstract base class.                                                                                          |
| [`LineItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/lineitem.md)               | A line item contains a single Item and the quantity that was ordered.                                         |
| [`Location`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/location.md)               | Location to associate with an Item, for example for filtering reasons if a product only available in an area. |
| [`Order`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/order.md)                     | An order sent upon user checkout.                                                                             |
| [`Product`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/product.md)                 | A product is a CategorizedItem that can be sold to users.                                                     |
| [`Review`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/review.md)                   | A user-created review of an item.                                                                             |
| [`Tag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/tag.md)                         | Additional tags about an item such as Brand for products or Author and Keywords for articles.                 |

## Annotation Types Summary

| Annotation Type                                      | Description                                                    |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| [`PromotionState`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/promotionstate.md) | Modifies how items will be selected and ordered for promotion. |
| [`Tag.Type `](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item-reference/tag-type.md)            | Specifies which type a tag belongs to.                         |
