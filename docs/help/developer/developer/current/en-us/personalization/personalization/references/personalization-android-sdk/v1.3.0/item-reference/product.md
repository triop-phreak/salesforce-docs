---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1f0c621b05d686120d9a83000d55a6f2ddd6aa0bd3061a82853d72ad51d6dbd
title: Product
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/item-reference/product.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59e9884ac9d9ea9729de9a746b1fe12f74f2530ce76e2d9a1d56f479b3bb403f
products:
  - Salesforce Personalization
---
# Product

A product is a [`CategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/categorizeditem.md) that can be sold to users. Products can be added to [`LineItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/lineitem.md) objects when they have been ordered by the user.

```java
public class Product
extends CategorizedItem
```

## Fields

| Field                                   | Description                                                                                  | Modifier and Type   |
| --------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------- |
| [`alternateId`](#alternateid)           | An identifier for a product other than the one stored in `Item.id`.                          | `java.lang.String`  |
| [`currency`](#currency)                 | An ISO 4217 currency code for the currency of this item's price such as `USD`, `EUR`, `GBP`. | `java.lang.String`  |
| [`inventoryCount`](#inventorycount)     | A count of available units.                                                                  | `java.lang.Integer` |
| [`listPrice`](#listprice)               | Optional field for capturing another price, such as MSRP, in order to illustrate discount.   | `java.lang.Double`  |
| [`price`](#price)                       | The unit price of the product.                                                               | `java.lang.Double`  |
| [`priceDescription`](#pricedescription) | Optional field for descriptive text for the price, such as the `Sale Price`.                 | `java.lang.String`  |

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

### price

```java
public java.lang.Double price
```

The unit price of the product. This is required when the product is being ordered but optional otherwise. For instance, if the product has variable pricing there may be no correct price for [`Context.viewItem(com.evergage.android.promote.Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#viewitem) events.

**note:** All cart and order interactions involving `LineItem` requires each `LineItem` to have a `price`.

### priceDescription

```java
public java.lang.String priceDescription
```

Optional field for descriptive text for the price, such as the `Sale Price`.

### listPrice

```java
public java.lang.Double listPrice
```

Optional field for capturing another price, such as MSRP, in order to illustrate discount.

### currency

```java
public java.lang.String currency
```

An ISO 4217 currency code for the currency of this item's price such as `USD`, `EUR`, `GBP`. If absent, the currency is assumed to be the dataset default currency.

### inventoryCount

```java
public java.lang.Integer inventoryCount
```

A count of available units. Alternatively, this may be simply 1 or 0 to indicate available or unavailable, respectively.

### alternateId

```java
public java.lang.String alternateId
```

An identifier for a product other than the one stored in [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id).

## Constructors

### Product

```java
public Product(java.lang.String id)
```

Builds a `Product` with the required id only. The product can then be further modified.

#### Parameters

| Parameter | Description    | Required? |
| --------- | -------------- | --------- |
| `id`      | See `Item.id`. | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Product`  |

Methods inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`fromJSONString`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#fromjsonstring)

### fromJSONObject

```java
public static Product fromJSONObject(org.json.JSONObject json,
                                     java.lang.String id)
```
