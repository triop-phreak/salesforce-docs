---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49db51ea42daf74c45209eee38e7b04f5d64df5f0aceeef2606e7cbe7f2d2b1c
title: Class Article
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.1/item-reference/article.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/article.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a482402c83c6561984ee801b5b98d69172324dd5a765ba7cef9d7c6004f355a3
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
public Date modifiedDate
```

Date and time when this article was last modified. For other dates that can be set, see [`Item.expiration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#expiration) and [`Item.published`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#published).

### subTitle

```java
@Nullable
public String subTitle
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
               String id)
```

Creates an article with the required ID only. The article can then be further modified.

#### Parameters

| Parameter | Description                 | Required? |
| --------- | --------------------------- | --------- |
| `id`      | See [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id) | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Article`  |
| `getItemType()`                                                 | String            |

Methods inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`fromJSONString`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#fromjsonstring)

### fromJSONObject

```java
public static Article fromJSONObject(org.json.JSONObject json,
                                     java.lang.String id)
```

### getItemType

```java
public String getItemType()
```

Specified by [`getItemType`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#getitemtype) in class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md).
