---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66cdbebc0190dd4d77903b4e6a92a462ce0c8001f110dbd2aa559c9bdfbafc92
title: Class Tag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/item-reference/tag.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e09e608b0dd8f47afbacf0d901e6c84ac6468ab3f61d730fc4989c2fcff10d30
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

| Field     | Description                                                  | Modifier and Type  |
| --------- | ------------------------------------------------------------ | ------------------ |
| `tagType` | The type of a tag. See [`Tag.Type`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/tag-type.md) for values. | `java.lang.String` |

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
| `Tag(java.lang.String id, java.lang.String tagType)` | Creates a Tag with the required id and type only. |

### Tag

```java
public Tag(java.lang.String id,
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
public static Tag fromJSONObject(org.json.JSONObject json,
                                 java.lang.String id)
```
