---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3e05dc5f5b74c10976f7bb781a37e55ec1286911128d7ad58972abb13a83893
title: Class Blog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/blog.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/blog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03f789b162ca8715efa15dd2cec44bcf834277a08e9771d759086249f726721b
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
@Nullable
public java.util.Date modifiedDate
```

Date and time when this blog was last modified. For other dates that can be set, see [`Item.expiration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#expiration) and [`Item.published`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#published).

### subTitle

```java
@Nullable
public java.lang.String subTitle
```

Subtitle for the blog. To set the title, see [`Item.name`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#name) .

## Constructors

### Blog

Creates a blog with the required id only. The blog can then be further modified.

```java
public Blog(@NonNull
            java.lang.String id)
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

Methods inherited from class `java.lang.Object`:

- `equals`
- `getClass`
- `hashCode`
- `notify`
- `notifyAll`
- `toString`
- `wait`
- `wait`
- `wait`

### fromJSONObject

```java
@Nullable
public static Blog fromJSONObject(@NonNull
                                            org.json.JSONObject json,
                                            @NonNull
                                            java.lang.String id)
```
