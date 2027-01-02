---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31d2403055c407befbbf19f4a1b453e915d71028363d33a70dc25fe1a9096ae2
title: LineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.2/item-reference/lineitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/lineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b991b4754d79a6eb146fba271cabe319a5f69f26bef0ef1fa0343692f7c4c415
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

**important:** All cart and order interactions involving `LineItem` requires each `LineItem` to have a `price`. For more information, see [`price`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/product.md#price).
