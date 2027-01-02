---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d8e272004f2aa2ed75a51658d409af25d612fcf8671359d103c8d9513b1aa3f
title: Order Attribute (Version 3.x)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-order-attribute-v3.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-order-attribute-v3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 240ccf0a9f0baf413b29733c260f29f24a71801b8d9d8e6be8e4d97a55be5970
products:
  - Data 360
---
# Order Attribute (Version 3.x)

An order attribute is contained within the event structure of Order Event and mapped in accordance with the order schema.

| Field Name         | Field Type                                                                    | Description                                                 |
| ------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `name`             | string                                                                        | **Required**. An event name described from the order event. |
| `order.attributes` | object                                                                        | A dictionary of user-supplied values.                       |
| `order.currency`   | string                                                                        | The currency of the order's total value.                    |
| `order.id`         | string                                                                        | **Required**. A unique order ID.                            |
| `order.lineItems`  | [Line Item Attribute](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-line-item-attribute.md) | An array of line item attribute values.                     |
| `order.totalValue` | number                                                                        | The order's total value.                                    |

## Order Attribute Example for iOS

```nolang
Order(
    id: "order-1",
    totalValue: 9.99,
    currency: "USD",
    attributes: [
        "PROMO_CODE": "HELLO"
    ]
    lineItems: [
        LineItem(
            catalogObjectType: "Product",
            catalogObjectId: "product-1",
            quantity: 1,
            price: 20,
            currency: "USD",
            attributes: [
                "gift_wrap": true,
                "gift card": "Dearly Beloved"
            ]
        ),
        LineItem(
            catalogObjectType: "Product",
            catalogObjectId: "product-2",
            quantity: 2,
            price: 5,
            currency: "USD",
            attributes: [
                "gift_wrap": false
            ]
        )
    ]
)
```

## Order Attribute Example for Android

```nolang
Order(
    id = "order-1",
    totalValue = 30.00,
    currency = "USD",
    attributes = mapOf(
        "PROMO_CODE" to "HELLO"
    ),
    lineItems = listOf(
        LineItem(
            catalogObjectId = "product-1",
            catalogObjectType = "Product",
            quantity = 1,
            price = 20.00,
            currency = "USD",
            attributes = mapOf(
                "gift_wrap" to true,
                "gift card" to "Dearly Beloved"
            )
        ),
        LineItem(
            catalogObjectId = "product-2",
            catalogObjectType = "Product",
            quantity = 2,
            price = 5.00,
            currency = "USD",
            attributes = mapOf(
                "gift_wrap" to false
            )
        )
    )
    )
```
