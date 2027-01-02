---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c114ebee31609500ddb6924e88dea07b048e10e0ce0fdcef930701e22cee928f
title: Class Tag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.1/item-reference/tag.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfd7125d3e8e947177648cfcedd8f7e600175038b380ddd91c96296e93fc462a
products:
  - Salesforce Personalization
---
# Class Tag

Additional tags about an item such as `Brand` for products or `Author` and `Keywords` for articles.

```java
public class Tag
extends Item
```

## Nested Class Summary

| Class                     | Description                            | Modifier and Type  |
| ------------------------- | -------------------------------------- | ------------------ |
| [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md) | Specifies which type a tag belongs to. | `static interface` |

## Fields

| Field     | Description                                                   | Modifier and Type  | Required? |
| --------- | ------------------------------------------------------------- | ------------------ | --------- |
| `tagType` | The type of a tag. For values, see [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md). | `java.lang.String` | Yes       |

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

## Constructors

| Constructor                                          | Description                                       |
| ---------------------------------------------------- | ------------------------------------------------- |
| `Tag(java.lang.String id, java.lang.String tagType)` | Creates a tag with the required ID and type only. |

### Tag

```java
public Tag(@NonNull
           String id,
           @NonNull
           String tagType)
```

Creates a tag with the required ID and type only. The tag can then be further modified.

#### Parameters

| Parameter | Description                   | Required? |
| --------- | ----------------------------- | --------- |
| `id`      | See [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id)   | Yes       |
| `tagType` | See [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md) | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Tag`      |
| `getItemType()`                                                 | String            |

### fromJSONObject

```java
public static Tag fromJSONObject(org.json.JSONObject json,
                                 java.lang.String id)
```

### getItemType

```java
public String getItemType()
```

Specified by [`getItemType`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#getitemtype) in class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md).
