---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a275740c9bcf22306a7ab7698ed3198ac29a9e1cb4849a94e4988dcc7d2ffb8
title: Class Blog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.1/item-reference/blog.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/blog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed7bf8fcc8a28f0dae390d39e50179623c78fdf953df6c7f0b5bc7ffe6ae1925
products:
  - Salesforce Personalization
---
# Class Blog

A blog is content that is typically presented as reverse chronologically sorted on a single topic.

```java
public class Blog
extends CategorizedItem
```

## Fields

| Field                           | Description                                     | Modifier and Type  |
| ------------------------------- | ----------------------------------------------- | ------------------ |
| [`modifiedDate`](#modifieddate) | Date and time when this blog was last modified. | `java.util.Date`   |
| [`subTitle`](#subtitle)         | Subtitle for the blog.                          | `java.lang.String` |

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
public java.util.Date modifiedDate
```

Date and time when this blog was last modified. For other dates that can be set, see [`Item.expiration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#expiration) and [`Item.published`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#published).

### subTitle

```java
public java.lang.String subTitle
```

Subtitle for the blog. To set the title, see [`Item.name`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#name) .

## Constructors

### Blog

Creates a blog with the required id only. The blog can then be further modified.

```java
public Blog(java.lang.String id)
```

**Parameters:**

| Parameter | Description                 | Required? |
| --------- | --------------------------- | --------- |
| `id`      | See [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id) | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Blog`     |

Methods inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`fromJSONString`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#fromjsonstring)

### fromJSONObject

```java
public static Blog fromJSONObject(org.json.JSONObject json,
                                  java.lang.String id)
```
