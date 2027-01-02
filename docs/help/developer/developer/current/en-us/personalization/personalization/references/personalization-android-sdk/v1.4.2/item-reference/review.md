---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4d98161583bfc4b0988e9bee5e8bc47dad1816006f8d1f70a4a088c12e695eb
title: Class Review
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.2/item-reference/review.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/review.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e513259ea44c4af077c3de5098a1df94e02e83b0377062e0e6db27e378e268e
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
public String itemId
```

The ID of the item being reviewed.

**See also**

- [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id)

### date

```java
@Nullable
public Date date
```

Date and time when the review was submitted.

### rating

```java
@Nullable
@IntRange(from=1L,
          to=100L)
public Integer rating
```

The score given to the item in this review. You must normalize the score to a value between, and including, 1 and 100.

### title

```java
@Nullable
public String title
```

The title of the review.

### content

```java
@Nullable
public String content
```

The text content of the review.

### userDisplayName

```java
@Nullable
public String userDisplayName

```

Name to be displayed along with review. The name may have no relation to the actual user ID.

### purchased

```java
@Nullable
public Boolean purchased
```

Whether the product was purchased by this user before being reviewed.

## Constructors

### Review

```java
public Review(@NonNull
       String itemId,
       @Nullable
       Date date,
       @Nullable @IntRange(from=1L,to=100L)
       Integer rating,
       @Nullable
       String title,
       @Nullable
       Boolean purchased)
```

Builds item review details, which can then be further modified. This method only builds a data object. To use it, pass it to one of the tracking methods like [`Context.review(Item, Review)`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#review).

#### Parameters

| Parameter   | Description                                               | Required? |
| ----------- | --------------------------------------------------------- | --------- |
| `itemId`    | The [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id) of the item being reviewed.   | Yes       |
| `date`      | See [`date`](#date).                                      | No        |
| `rating`    | See [`rating`](#rating). The value must be from 1 to 100. | No        |
| `title`     | See [`title`](#title).                                    | No        |
| `purchased` | See [`purchased`](#purchased).                            | No        |

## Methods

| Method                                     | Modifier and Type |
| ------------------------------------------ | ----------------- |
| `fromJSONObject(org.json.JSONObject json)` | `static Review`   |

### fromJSONObject

```java
public static Review fromJSONObject(org.json.JSONObject json)
```
