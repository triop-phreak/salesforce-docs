---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 178ec8a9b0a4a19ec78d3e88684a26af885a575210fd65ac786e1c0d0d9efa16
title: Class Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/category.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75082b45d532c016438ff4870353efcd91140d297e1b4bb3360192b2e23a24db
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
public Category(@NonNull
                java.lang.String id)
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
@Nullable
public static Category fromJSONObject(@NonNull
                                                org.json.JSONObject json,
                                                @NonNull
                                                java.lang.String id)
```
