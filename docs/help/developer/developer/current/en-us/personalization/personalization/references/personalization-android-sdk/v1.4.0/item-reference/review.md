---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9757ed1da95252fe7ab0651e1cfd0cb527ebdbb23dea8a7be5c191adb19aa704
title: Class Review
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.0/item-reference/review.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/review.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52b4b53281f04859c1ffe407d82418ed97d304277d448287c572a2b047809c83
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
public java.lang.String itemId
```

The ID of the item being reviewed.

**See also**

- [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id)

### date

```java
public java.util.Date date
```

Date and time when the review was submitted.

### rating

```java
public java.lang.Integer rating
```

Score given to the item in this review, must be normalized to the range 1-100 inclusive.

### title

```java
public java.lang.String title
```

The title of the review.

### content

```java
public java.lang.String content
```

The text content of the review.

### userDisplayName

```java
public java.lang.String userDisplayName
```

Name to be displayed along with review, may have no relation to actual user ID.

### purchased

```java
public java.lang.Boolean purchased
```

Whether the product was purchased by this user before being reviewed.

## Constructors

### Review

```java
public Review(java.lang.String itemId,
              java.util.Date date,
              java.lang.Integer rating,
              java.lang.String title,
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
public static Review fromJSONObject(org.json.JSONObject json)
```
