---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9d74787149a09cc92b742a8d646f3268a7a0dbad7461ab5706ffb05a86252b6
title: Line Item Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-line-item-data.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-line-item-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5a81f072e1806b2cca746a9f329e8d9d7f91972967b876fb10afc36bb0b9a96
products:
  - Experiences
---

# Line Item Data

Line items are intended to describe purchasable items. They’re used in cart, catalog, and wish-list interactions.

## Fields

|Field Name|Type|Description|
|----------|----|-----------|
|`attributes`|object|A dictionary of values that you supply.|
|`catalogObjectId`|string|Required. A unique identifier representing the catalog object referenced in the line item.|
|`catalogObjectType`|string|Required. A name representing the catalog object referenced in the line item.|
|`currency`|string|The currency of the price field.|
|`price`|number|The price of the catalog object referenced in the line item.|
|`quantity`|number|Required. The number of catalog objects in this line item.|


## Example

Here’s a basic structure of a line item used within an interaction.

```nolang
{
   lineItems: {
      id: 'line-item-12345',
      catalogObject: {
         id: 'catalog-id-12345678',
         type: 'Product'
      },
      attributes: {
         quantity: 12,
         price: 2.5,
         imageUrl: 'https://commerce.salesforce.com/blueshirt.jpg',
         name: 'blue-shirt'
      },
}
```

