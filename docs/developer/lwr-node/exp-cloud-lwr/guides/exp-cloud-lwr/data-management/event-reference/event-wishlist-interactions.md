---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d80aefd6c39abed2ba751b25f23891e5899942850dc6dbe18fa2b2f6cc4f5c63
title: Wish-List Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-wishlist-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-wishlist-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c75001186a18d386bea69696f514443379cb8ea3bd3fb6db20e834e478985bc3
products:
  - Experiences
---

# Wish-List Interactions

A wish-list interaction occurs when a customer adds or removes items from their wish list.

|Interaction Name|Description|
|----------------|-----------|
|wish-list-add|Captures an event for the addition of an item to a wish list.|
|wish-list-remove|Captures an event for the removal of an item from a wish list.|
|wish-list-replace|Captures an event for the replacement of all items in a wish list at the same time.|
|wish-list-update|Captures events for updates to a wish list.|

## Fields

|Field|Type|Details|
|-----|----|-------|
|`attributes`|object|A dictionary of values that you supply.|
|`id`|string|Required. A unique ID representing the Wishlist object.|
|`lineItems`|[Line Item Data](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-line-item-data.md)|Required. A single Line Item Data value.|
|`name`|string|Required. The event name.|

## Add to Wish List Interaction Event

```javascript

event.target.dispatchEvent(
   new CustomEvent('experience_interaction', {
      bubbles: true,
      composed: true,
      detail: {
         name: 'wish-list-add',
         wishList: {
            id: 'wish-list-12345',
            lineItems: {
               catalogObject: {
                  id: 'catalog-id-12345678',
                  type: 'Product'
               },
               attributes: {
                  quantity: 12,
                  price: 2.5,
                  name: 'gray-jeans'
               },
            },
            attributes: {
               currency: '$',
               name: 'my-personal-wish-list,
            },
         },
      },
   })
);

```

