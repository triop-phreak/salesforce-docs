---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8fd42d377d12889835bfc646d005ddf0a90858b53bf57158156892c64d07c31
title: EVGReview Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.0/item-references/EVGReview.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGReview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e00dacb6ff9cbe7196bc05f16ee0fc5f76c07f40f6f339e40791d14be96f277
products:
  - Salesforce Personalization
---
# EVGReview Class Reference

| Inherits from | Declared in  |
| ------------- | ------------ |
| `NSObject`    | `EVGItems.h` |

## Overview

A user-created review of an item.

### itemId

The ID (see [`[EVGItem evgId]`](EVGItem.md#evgid)) of the item being reviewed.

```c
@property (nullable, nonatomic, copy) NSString *itemId
```

### date

Date and time when the review was submitted.

```c
@property (nullable, nonatomic, strong) NSDate *date
```

### rating

Score given to the item in this review, must be normalized to the range 1-100 inclusive.

```c
@property (nullable, nonatomic, strong) NSNumber *rating
```

### title

The title of the review.

```c
@property (nullable, nonatomic, copy) NSString *title
```

### content

The text content of the review.

```c
@property (nullable, nonatomic, copy) NSString *content
```

### userDisplayName

Name to be displayed along with review, may have no relation to actual user ID.

```c
@property (nullable, nonatomic, copy) NSString *userDisplayName
```

### purchased

Whether the product was purchased by this user before being reviewed.

```c
@property (nonatomic) BOOL purchased
```

### reviewWithItemId:date:rating:title:purchased:

Builds review details for an item. This method only builds a data object. To use it, pass it to one of the tracking methods like [`[EVGContext review:reviewDetails:]`](../api-reference/EVGContext.md#review:reviewdetails:).

```c
+ (nonnull instancetype)reviewWithItemId:(nonnull NSString *)itemId date:(nullable NSDate *)date rating:(nullable NSNumber *)rating title:(nullable NSString *)title purchased:(BOOL)purchased
```

**Parameters**

| Parameter   | Description                                                                   |
| ----------- | ----------------------------------------------------------------------------- |
| `itemId`    | The required [`[EVGItem evgId]`](EVGItem.md#evgid) of the item being reviewed |
| `date`      | See [`date`](#date)                                                           |
| `rating`    | See [`rating`](#rating)                                                       |
| `title`     | See [`title`](#title)                                                         |
| `purchased` | See [`purchased`](#purchased)                                                 |

**Return Value**

Review details which can be further modified.
