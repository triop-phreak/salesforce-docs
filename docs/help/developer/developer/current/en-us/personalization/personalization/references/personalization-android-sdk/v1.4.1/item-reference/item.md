---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 550b9762c5f44d17e333f2404eaed5ab78e81ac58ecc68a1a83e37f93d425a05
title: Class Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.1/item-reference/item.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7edfffa34fe4ae3b3a7534959381e4d941b31c8290cacd4f9e01227bd4b8295
products:
  - Salesforce Personalization
---
# Class Item

Abstract base class. An item is something in a site or app that users can view or otherwise engage with. Typical examples are products, articles, and blogs. Marketing Cloud Personalization tracks descriptive fields and user activity against items. This activity can be used to build reports and to promote relevant items to users.

All fields are optional unless otherwise stated. Send optional fields only if they’re relevant to the transaction (for instance, `LineItem.item.price`) or if they aren’t already included with web activity in the same dataset.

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
| [`imageUrl`](#imageurl)             | Fully qualified URL for the image representing this item.                                                       | `java.lang.String`    |
| [`location`](#location)             | Location related to this item.                                                                                  | `Location`            |
| [`name`](#name)                     | Name of a `Product`, `Category`, or `Tag`.                                                                      | `java.lang.String`    |
| [`numRatings`](#numratings)         | Total number of ratings given to this item.                                                                     | `java.lang.Integer`   |
| [`promotionState`](#promotionstate) | An optional promotion state that modifies how items are selected and ordered for promotion.                     | `java.lang.String`    |
| [`published`](#published)           | If set, this item is published or made available on or after this time.                                         | `java.util.Date`      |
| [`rating`](#rating)                 | Overall score for the item.                                                                                     | `java.lang.Double`    |
| [`tags`](#tags)                     | Additional descriptive tags about an item such as `Brand` for products or `Author` and `Keywords` for articles. | `java.util.List<Tag>` |
| [`url`](#url)                       | Link to this item.                                                                                              | `java.lang.String`    |

### id

```java
@NonNull
public String id
```

**Required**. Uniquely identifies an Item. The ID of a category must also identify its parents, separated by pipe (`|`) characters. If a category has the ID "parent" and another category is the child of the first, the child's ID might be `parent|child`.

### name

```java
@Nullable
public String name
```

Name of a `Product`, `Category`, or `Tag`. This name serves as the title for an Article or Blog.

### description

```java
@Nullable
public String description
```

Overview text about the item.

### url

```java
@Nullable
public String url
```

Link to this item.

### imageUrl

```java
@Nullable
public String imageUrl
```

Fully qualified URL for the image representing this item.

### location

```java
@Nullable
public Location location
```

Location related to this item.

### tags

```java
@Nullable
public List<Tag> tags
```

Additional descriptive tags about an item such as Brand for products or Author and Keywords for articles.

**See Also**

- [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md)

### rating

```java
@Nullable
public Double rating
```

Overall score for the item.

### numRatings

```java
@Nullable
@IntRange(from=0L)
public Integer numRatings
```

Total number of ratings given to this item.

### promotionState

```java
@Nullable
public String promotionState
```

An optional promotion state that modifies how items are selected and ordered for promotion. For a list of allowed values and meanings, see [`PromotionState`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/promotionstate.md).

### published

```java
@Nullable
public Date published
```

If set, this item is published or made available on or after this time. Unpublished items are excluded from promotion campaigns.

### expiration

```java
@Nullable
public Date expiration
```

If set, this item will be expired/unavailable on or after this time. Expired items are excluded from promotion campaigns.

## Methods

| Method                                        | Modifier and Type |
| --------------------------------------------- | ----------------- |
| `fromJSONString(java.lang.String jsonString)` | `static Item`     |
| `getItemType()`                               | `abstract String` |

### fromJSONObject

```java
public static Item fromJSONString(java.lang.String jsonString)
```

### getItemType

```java
public abstract String getItemType()
```
