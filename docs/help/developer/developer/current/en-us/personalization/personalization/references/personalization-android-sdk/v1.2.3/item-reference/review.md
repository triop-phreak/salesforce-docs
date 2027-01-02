---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f57c3d923b6b2df84157898a0baeb2deb15d6725bd6feb8925f75cf7fc012ac
title: Class Review
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/review.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/review.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfa8eb2193aea416de0c0a3002c65af80b1686c083c52a13ea297061ca33624d
products:
  - Salesforce Personalization
---
# Class Review

A user-created review of an item.

```java
public class Review
extends java.lang.Object
```

## Fields

| Field                                 | Description                                                                              | Modifier and Type   |
| ------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------- |
| [`content`](#content)                 | The text content of the review.                                                          | `java.lang.String`  |
| [`date`](#date)                       | Date and time when the review was submitted.                                             | `java.util.Date`    |
| [`itemId`](#itemid)                   | The ID of the item being reviewed.                                                       | `java.lang.String`  |
| [`purchased`](#purchased)             | Whether the product was purchased by this user before being reviewed.                    | `java.lang.Boolean` |
| [`rating`](#rating)                   | Score given to the item in this review, must be normalized to the range 1-100 inclusive. | `java.lang.Integer` |
| [`title`](#title)                     | The title of the review.                                                                 | `java.lang.String`  |
| [`userDisplayName`](#userdisplayname) | Name to be displayed along with review, may have no relation to actual user ID.          | `java.lang.String`  |

### itemId

```java
@NonNull
public java.lang.String itemId
```

The ID of the item being reviewed.

**See also**

- [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id)

### date

```java
@Nullable
public java.util.Date date
```

Date and time when the review was submitted.

### rating

```java
@Nullable
public java.lang.Integer rating
```

Score given to the item in this review, must be normalized to the range 1-100 inclusive.

### title

```java
@Nullable
public java.lang.String title
```

The title of the review.

### content

```java
@Nullable
public java.lang.String content
```

The text content of the review.

### userDisplayName

```java
@Nullable
public java.lang.String userDisplayName
```

Name to be displayed along with review, may have no relation to actual user ID.

### purchased

```java
@Nullable
public java.lang.Boolean purchased
```

Whether the product was purchased by this user before being reviewed.

## Constructors

### Review

```java
public Review(@NonNull
              java.lang.String itemId,
              @Nullable
              java.util.Date date,
              @Nullable
              java.lang.Integer rating,
              @Nullable
              java.lang.String title,
              @Nullable
              java.lang.Boolean purchased)
```

Builds item review details, which can then be further modified. This method only builds a data object. To use it, pass it to one of the tracking methods like [`Context.review(Item, Review)`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#review).

#### Parameters

| Parameter   | Description                                    | Required? |
| ----------- | ---------------------------------------------- | --------- |
| `itemId`    | The `Item.id` of the item being reviewed       | Yes       |
| `date`      | See `date`                                     | No        |
| `rating`    | See `rating`. Should be a value from 1 to 100. | No        |
| `title`     | See `title`                                    | No        |
| `purchased` | See [`purchased`](#purchased)                  | No        |

## Methods

| Method                                     | Modifier and Type |
| ------------------------------------------ | ----------------- |
| `fromJSONObject(org.json.JSONObject json)` | `static Review`   |

### fromJSONObject

```java
@Nullable
public static Review fromJSONObject(@NonNull
                                              org.json.JSONObject json)
```
