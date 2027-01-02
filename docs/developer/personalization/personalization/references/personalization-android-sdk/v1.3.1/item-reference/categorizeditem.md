---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f7c76398e6fc726cb7f702c5946af80351f0637f9a48bfe57268d93c92a954d
title: Class CategorizedItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.1/item-reference/categorizeditem.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/categorizeditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6479386309a83240144b0e34407c61ff2e7138335ac5ae59058d14b683d8a52
products:
  - Salesforce Personalization
---
# Class CategorizedItem

Abstract class. A categorized item belongs to one or more categories. For more information, see [`Product`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.md), [`Article`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/article.md), and [`Blog`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/blog.md).

```java
public abstract class CategorizedItem
extends Item
```

Direct known subclasses:

- [`Article`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/article.md)
- [`Blog`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/blog.md)
- [`Product`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.md)

## Fields

### categories

```java
public java.util.List<Category> categories
```

The categories that this categorized item belongs to.

Fields inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`description`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#description)
- [`expiration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#expiration)
- [`id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id)
- [`imageUrl`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#imageurl)
- [`location`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#location)
- [`name`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#name)
- [`numRatings`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#numratings)
- [`promotionState`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#promotionstate)
- [`published`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#published)
- [`rating`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#rating)
- [`tags`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#tags)
- [`url`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#url)

## Methods

Methods inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`fromJSONString`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#fromjsonstring)
