---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bc436cf8ea735924eddcf924f36dc7bab93f6a9a73cc05d144efc14e036d997
title: Class Tag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/tag.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c6e1b85e830532977e9f9d86dfc8c0dd28a548846dca58be12cc4f89547e27e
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

| Class                     | Description                            | Modifier and Type   |
| ------------------------- | -------------------------------------- | ------------------- |
| [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md) | Specifies which type a tag belongs to. | `static interface ` |

## Fields

| Field                 | Description                                                  | Modifier and Type  |
| --------------------- | ------------------------------------------------------------ | ------------------ |
| [`tagType`](#tagtype) | The type of a tag. See [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md) for values. | `java.lang.String` |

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

### tagType

```java
@NonNull
public java.lang.String tagType
```

**important:** This is a required field.

The type of a tag. See [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md) for values.

## Constructors

| Constructor                                          | Description                                       |
| ---------------------------------------------------- | ------------------------------------------------- |
| `Tag(java.lang.String id, java.lang.String tagType)` | Creates a Tag with the required id and type only. |

### Tag

```java
public Tag(@NonNull
           java.lang.String id,
           @NonNull
           java.lang.String tagType)
```

Creates a Tag with the required id and type only. The tag can then be further modified.

#### Parameters

| Parameter | Description    | Required? |
| --------- | -------------- | --------- |
| `id`      | See `Item.id`  | Yes       |
| `tagType` | See `Tag.Type` | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Tag`      |

### fromJSONObject

```java
@Nullable
public static Tag fromJSONObject(@NonNull
                                           org.json.JSONObject json,
                                           @NonNull
                                           java.lang.String id)
```
