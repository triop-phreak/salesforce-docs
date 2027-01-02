---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98752140111ca03ac8e15232106622a1848e2e1f38f02db8401d3ed7aba522a8
title: LineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.1/item-reference/lineitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/lineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71cb719c1050e2979665fa3ed00a9819c3a1c068a1ce2def08f6f78e9daa1f29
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

| Field                               | Description                                                                                         | Modifier and Type   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------- |
| [`attributedTerm`](#attributedterm) | Word to associate with this item that is then used in SmartSearch.                                  | `java.lang.String`  |
| [`item`](#item)                     | The item being ordered. It must be an instance of a concrete subclass of `Item`, such as `Product`. | `Item`              |
| [`quantity`](#quantity)             | The quantity of the item being ordered.                                                             | `java.lang.Integer` |

### quantity

```java
@Nullable
public Integer quantity
```

The quantity of the item being ordered.

### item

```java
@NonNull
public Item item
```

The item being ordered. It must be an instance of a concrete subclass of `Item`, such as `Product`.

### attributedTerm

```java
@Nullable
public String attributedTerm
```

Word to associate with this item that is then used in SmartSearch.

## Constructor

```java
public LineItem(@NonNull
                Item item,
                @Nullable
                Integer quantity)
```

Builds a line item which contains the specified number of units of a product in an order. This method only builds a data object. To use it, pass it to one of the tracking methods like `Context.addToCart(com.evergage.android.promote.LineItem)`.

**Parameters:**

| Parameter  | Description                                                  | Required? |
| ---------- | ------------------------------------------------------------ | --------- |
| `item`     | The `Item` (such as `Product`) being ordered                 | Yes       |
| `quantity` | The number of units of the product this line item represents | No        |

**note:** When you pass a line item with product to [`addToCart`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#addtocart), [`removeFromCart`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#removefromcart), [`viewCart`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#viewcart), or [`purchase`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#purchase), the product must have a non-null [`price`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.md#price). If the product doesn't have a price, the SDK drops a product-backed line item before it sends the event, and logs an error in Logcat identifying the affected product ID.
