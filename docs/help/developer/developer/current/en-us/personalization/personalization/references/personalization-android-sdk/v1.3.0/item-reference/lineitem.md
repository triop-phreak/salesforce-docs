---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9356aa9b7e1fbc2d089ee4f36b73da01c38bdf37527dc5e4bd3802fdd3566b51
title: LineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/item-reference/lineitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/lineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53ec32db2dd5c271af4dadcd20279daa0f3892cb14a9f053e4d82e3182ff511e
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
public java.lang.Integer quantity
```

The quantity of the item being ordered.

### item

```java
public Item item
```

The item being ordered, must be a concrete subclass of `Item` such as `Product`

### attributedTerm

```java
public java.lang.String attributedTerm
```

Word to associate with this item that will then be used in SmartSearch.

## Constructor

### LineItem

```java
public LineItem(Item item,
                java.lang.Integer quantity)
```

Builds a line item which contains the specified number of units of a product in an order. This method only builds a data object. To use it, pass it to one of the tracking methods like `Context.addToCart(com.evergage.android.promote.LineItem)`.

**Parameters:**

| Parameter  | Description                                                  | Required? |
| ---------- | ------------------------------------------------------------ | --------- |
| `item`     | The `Item` (such as `Product`) being ordered                 | Yes       |
| `quantity` | The number of units of the product this line item represents | No        |

**important:** All cart and order interactions involving `LineItem` requires each `LineItem` to have a `price`. For more information, see [`price`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.md#price).
