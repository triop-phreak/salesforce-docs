---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8d2e0ee323963036e0c1e1735f71e45c2b3d4fd7d5d9f1424a07442ea4b732f
title: Class Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.1/item-reference/item.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae28ea4fac2ddee3f69ee8042df3c796579aa62c6d8a19e728a82d87eed4074d
products:
  - Salesforce Personalization
---
# Class Item

Abstract base class. An item is something in a site or app that users can view or otherwise engage with. Typical examples are products, articles, and blogs. Marketing Cloud Personalization tracks descriptive fields and user activity against items. This activity can be used to build reports and to promote relevant items to users.

All fields are optional unless otherwise stated. Generally, optional fields should only be sent if they are specific to this transaction (e.g. `LineItem.item.price`) or if they aren't already being sent along with web activity on the same dataset.

```java
public abstract class Item
extends java.lang.Object
```

Direct known subclasses:

- [`CategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/categorizeditem.md)
- [`Category`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/category.md)
- [`Tag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag.md)

Also refer to:

- [`Category`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/category.md)
- [`Tag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag.md)
- [`Article`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/article.md)
- [`Blog`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/blog.md)
- [`Product`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.md)

## Fields

| Field                               | Description                                                                                                     | Modifier and Type     |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------- |
| [`description`](#description)       | Overview text about the item.                                                                                   | `java.lang.String`    |
| [`expiration`](#expiration)         | If set, this item will be expired/unavailable on or after this time.                                            | `java.util.Date`      |
| [`id`](#id)                         | The item's ID. **Required**.                                                                                    | `java.lang.String`    |
| [`imageUrl`](#imageurl)             | Fully-qualified URL for the image representing this item.                                                       | `java.lang.String`    |
| [`location`](#location)             | Location related to this item.                                                                                  | `Location`            |
| [`name`](#name)                     | Name of a `Product`, `Category` or `Tag`.                                                                       | `java.lang.String`    |
| [`numRatings`](#numratings)         | Total number of ratings given to this item.                                                                     | `java.lang.Integer`   |
| [`promotionState`](#promotionstate) | An optional promotion state that modifies how items will be selected and ordered for promotion.                 | `java.lang.String`    |
| [`published`](#published)           | If set, this item will be published/available on or after this time.                                            | `java.util.Date`      |
| [`rating`](#rating)                 | Overall score for the item.                                                                                     | `java.lang.Double`    |
| [`tags`](#tags)                     | Additional descriptive tags about an item such as `Brand` for products or `Author` and `Keywords` for articles. | `java.util.List<Tag>` |
| [`url`](#url)                       | Link to this item.                                                                                              | `java.lang.String`    |

### id

```java
public java.lang.String id
```

**Required**. Uniquely identifies an Item. The ID of a category must also identify its parents, separated by pipe (`|`) characters. If a category has the ID "parent" and another category is the child of the first, the child's ID might be "parent|child".

### name

```java
public java.lang.String name
```

Name of a Product, Category or Tag. This serves as the title for an Article or Blog.

### description

```java
public java.lang.String description
```

Overview text about the item.

### url

```java
public java.lang.String url
```

Link to this item.

### imageUrl

```java
public java.lang.String imageUrl
```

Fully-qualified URL for the image representing this item.

### location

```java
public Location location
```

Location related to this item.

### tags

```java
public java.util.List<Tag> tags
```

Additional descriptive tags about an item such as Brand for products or Author and Keywords for articles.

**See Also**

- [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md)

### rating

```java
public java.lang.Double rating
```

Overall score for the item.

### numRatings

```java
public java.lang.Integer numRatings
```

Total number of ratings given to this item.

### promotionState

```java
public java.lang.String promotionState
```

An optional promotion state that modifies how items will be selected and ordered for promotion. For a list of allowed values and meanings, see [`PromotionState`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/promotionstate.md).

### published

```java
public java.util.Date published
```

If set, this item will be published/available on or after this time. Unpublished items will be excluded from promotion campaigns.

### expiration

```java
public java.util.Date expiration
```

If set, this item will be expired/unavailable on or after this time. Expired items will be excluded from promotion campaigns.

## Methods

| Method                                        | Modifier and Type |
| --------------------------------------------- | ----------------- |
| `fromJSONString(java.lang.String jsonString)` | `static Item`     |

### fromJSONObject

```java
public static Item fromJSONString(java.lang.String jsonString)
```
