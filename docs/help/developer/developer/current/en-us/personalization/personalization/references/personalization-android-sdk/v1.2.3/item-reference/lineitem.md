---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b42a42187c7b6401777675b9fc39f53fefa739baef1258a64043922a8b275a9
title: LineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/lineitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/lineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a363e278a32ba09e0c818926b13cf9c5c9d3493ff729c77cadbadb78f1ee9a00
products:
  - Salesforce Personalization
---
# LineItem

A line item contains a single Item and the quantity that was ordered.

```java
public class LineItem
extends java.lang.Object
```

## Fields

| Field                               | Description                                                                     | Modifier and Type   |
| ----------------------------------- | ------------------------------------------------------------------------------- | ------------------- |
| [`attributedTerm`](#attributedterm) | Word to associate with this item that will then be used in SmartSearch.         | `java.lang.String`  |
| [`item`](#item)                     | The item being ordered, must be a concrete subclass of `Item` such as `Product` | `Item`              |
| [`quantity`](#quantity)             | The quantity of the item being ordered.                                         | `java.lang.Integer` |

### quantity

```java
@Nullable
public java.lang.Integer quantity
```

The quantity of the item being ordered.

### item

```java
@Nullable
public Item item
```

The item being ordered, must be a concrete subclass of `Item` such as `Product`

### attributedTerm

```java
@Nullable
public java.lang.String attributedTerm
```

Word to associate with this item that will then be used in SmartSearch.

## Constructor

### LineItem

```java
public LineItem(@NonNull
                Item item,
                @Nullable
                java.lang.Integer quantity)
```

Builds a line item which contains the specified number of units of a product in an order. This method only builds a data object. To use it, pass it to one of the tracking methods like `Context.addToCart(com.evergage.android.promote.LineItem)`.

**Parameters:**

| Parameter  | Description                                                  | Required? |
| ---------- | ------------------------------------------------------------ | --------- |
| `item`     | The `Item` (such as `Product`) being ordered                 | Yes       |
| `quantity` | The number of units of the product this line item represents | No        |

**important:** All cart and order interactions involving `LineItem` requires each `LineItem` to have a `price`. For more information, see [`price`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.md#price).
