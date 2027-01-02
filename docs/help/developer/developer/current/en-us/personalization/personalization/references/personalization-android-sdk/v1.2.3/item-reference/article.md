---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc395db08268609f5746ada0ba85f1064af20bcf19211fb2a20dce241049e12e
title: Class Article
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/article.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/article.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64b6ae6d28951cfef18cf0ff0309c46cffbbf17fb9409ca569d4c9f10589f59b
products:
  - Salesforce Personalization
---
# Class Article

An article is content that is typically organized by category or keyword.

```java
public class Article
extends CategorizedItem
```

## Fields

| Field                           | Description                                        | Modifier and Type  |
| ------------------------------- | -------------------------------------------------- | ------------------ |
| [`modifiedDate`](#modifieddate) | Date and time when this article was last modified. | `java.util.Date`   |
| [`subTitle`](#subtitle)         | Subtitle for this article.                         | `java.lang.String` |

Fields inherited from class [`CategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/categorizeditem.md):

- [`categories`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/categorizeditem.md#categories)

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

### modifiedDate

```java
@Nullable
public java.util.Date modifiedDate
```

Date and time when this article was last modified. For other dates that can be set, see [`Item.expiration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#expiration) and [`Item.published`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#published).

### subTitle

```java
@Nullable
public java.lang.String subTitle
```

Subtitle for this article. To set the title, see [`Item.name`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#name) .

## Constructors

```java
Article(java.lang.String id)
```

Creates an article with the required ID only.

### Article

```java
public Article(@NonNull
               java.lang.String id)
```

Creates an article with the required id only. The article can then be further modified.

#### Parameters

| Parameter | Description                 | Required? |
| --------- | --------------------------- | --------- |
| `id`      | See [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id) | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Article`  |

Methods inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`fromJSONString`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#fromjsonstring)

### fromJSONObject

```java
@Nullable
public static Article fromJSONObject(@NonNull
                                               org.json.JSONObject json,
                                               @NonNull
                                               java.lang.String id)
```
