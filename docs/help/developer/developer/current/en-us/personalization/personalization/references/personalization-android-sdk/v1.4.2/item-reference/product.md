---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a6219dd386390a877bc53dd8e7b99f11375f7f7079fbd9bbb41b214f15388a2
title: Product
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.2/item-reference/product.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b1acf32b64fbb884a93896c8f2f992accc9c39a8f1df0497b903dbb44135482
products:
  - Salesforce Personalization
---
# Product

A product is a [`CategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/categorizeditem.md) that can be sold to users. You can add products to [`LineItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/lineitem.md) objects when a user orders them.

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
| [`listPrice`](#listprice)               | Optional field for capturing another price, such as MSRP, in order to illustrate a discount. | `java.lang.Double`  |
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
@Nullable
public Double price
```

The unit price of the product. The unit price is required when the product is being ordered but optional otherwise. For instance, if the product has variable pricing, a specific price may not be available for [`Context.viewItem(com.evergage.android.promote.Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#viewitem) events.

**note:** All cart and order interactions involving `LineItem` requires each `LineItem` to have a `price`.

### priceDescription

```java
@Nullable
public String priceDescription
```

Optional field for descriptive text for the price, such as the `Sale Price`.

### listPrice

```java
@Nullable
public Double listPrice
```

Optional field for capturing another price, such as MSRP, in order to illustrate a discount.

### currency

```java
@Nullable
public String currency
```

An ISO 4217 currency code for the currency of this item's price, such as `USD`, `EUR`, `GBP`. If absent, the currency is assumed to be the dataset default currency.

### inventoryCount

```java
@Nullable
public Integer inventoryCount
```

A count of available units. Alternatively, the value can simply be `1` or `0` to indicate that the product is available or unavailable, respectively.

### alternateId

```java
@Nullable
public String alternateId
```

An identifier for a product other than the one stored in [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id).

## Constructors

```java
public Product(@NonNull
       String id)
```

Builds a `Product` with the required ID only. The product can then be further modified.

**Parameters**

| Parameter | Description                  | Required? |
| --------- | ---------------------------- | --------- |
| `id`      | See [`Item.id`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#id). | Yes       |

## Methods

| Method                                                          | Modifier and Type |
| --------------------------------------------------------------- | ----------------- |
| `fromJSONObject(org.json.JSONObject json, java.lang.String id)` | `static Product`  |
| `getItemType()`                                                 | String            |

Methods inherited from class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md):

- [`fromJSONString`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#fromjsonstring)

### fromJSONObject

```java
public static Product fromJSONObject(org.json.JSONObject json,
                                     java.lang.String id)
```

### getItemType

```java
public String getItemType()
```

Specified by [`getItemType`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md#getitemtype) in class [`Item`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/item.md).
