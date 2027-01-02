---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0d11746050fb9066e637100794149dab8caacab96f3f5a5e6593c8a1f49e824
title: Class Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/item-reference/category.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a57bcd359d4dfe6972422d8f866277e026a85a16f311d519c0107a13c1bd56ec
products:
  - Salesforce Personalization
---
# Class Category

A category organizes other items and is contained in a hierarchy.

```java
public class Category
extends Item
```

## Fields

### isDepartment

```java
public java.lang.Boolean isDepartment
```

If `true`, this category is in a department. Dynamic promoted content can be configured to only choose categories that are also departments.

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

### Category

```java
public Category(java.lang.String id)
```

Creates a `Category` with the required id only. The category can then be further modified.

**Parameters:**

| Parameter | Description   | Required? |
| --------- | ------------- | --------- |
| `id`      | See `Item.id` | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Category` |

Methods inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`fromJSONString`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#fromjsonstring)

### fromJSONObject

```java
public static Category fromJSONObject(org.json.JSONObject json,
                                      java.lang.String id)
```
