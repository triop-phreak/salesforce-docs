---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc55d7d1361dd42e5385c0c25804702a036c810980f9a87689bb05f63c1913a3
title: Catalog Interactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/data-management/event-reference/event-catalog-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-catalog-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 487facc2bde1c2e1aa4872196967acb97802aa5f9e4d31c76e0162f38503c9fe
products:
  - Experiences
---

# Catalog Interactions

A catalog interaction occurs when a customer interacts with various tracking items. For example, catalog items could include a product or a blog post.

|Interaction Name|Description|
|----------------|-----------|
|catalog-object-click|Captures the event of a user clicking a catalog object.|
|catalog-object-impression|Captures the event of a user viewing search results or category products. Available in package version 1.3 and later.|
|catalog-object-view-start|Captures the start point of a user viewing a catalog object.|
|catalog-object-view-stop|Captures the stop point of a user viewing a catalog object.|
|form-submit|Captures the event of a user submitting a form.|

## Fields

|Field|Type|Details|
|-----|----|-------|
|`attributes`|object|A dictionary of values that you supply.|
|`id`|string|Required. A unique ID representing the Catalog object.|
|`lineItems`|[Line Item Data](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/event-line-item-data.md)|Required. A single-Line Item Data value.|
|`name`|string|Required. The event name.|
|`type`|string|Required. A type name representing the catalog object. If `type` is set to `product`, the interaction is sent to the [Product Browse Engagement DMO](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_product_browse_engagement_dmo.htm). If `type` is set to anything else, the interaction is sent to the [Website Engagement DMO](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_website_engagement_dmo.htm).|

## View Catalog Object Start Interaction Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
        bubbles: true,
        composed: true,
        detail: {
            name: 'catalog-object-view-start',
            catalogObject: {
                id: 'product-12345678',
                lineItems: {
                    id: 'line-item-12345',
                    catalogObject: {
           .            id: 'catalog-id-12345678',
                        type: 'Product'
                    },
                    attributes: {
                        quantity: 12,
                        price: 2.5,
                        name: 'blue-shirt'
                    },
                },
            },
        },
    })
);

```

## View Catalog Object Stop Interaction Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
        bubbles: true,
        composed: true,
        detail: {
            name: 'catalog-object-view-stop,
            catalogObject: {
                id: 'product-12345678',
                lineItems: {
                    id: 'line-item-12345',
                    catalogObject: {
           .            id: 'catalog-id-12345678',
                        type: 'Product'
                    },
                    attributes: {
                        quantity: 12,
                        price: 2.5,
                        name: 'blue-shirt'
                    },
                },
            },
        },
    })
);

```

## Click Catalog Interaction Event

```javascript

event.target.dispatchEvent(
    new CustomEvent('experience_interaction', {
        bubbles: true,
        composed: true,
        detail: {
            name: 'catalog-object-click',
             catalogObject: {
                id: 'product-12345678',
                lineItems: {
                    id: 'line-item-12345',
                    catalogObject: {
           .            id: 'catalog-id-12345678',
                        type: 'Product'
                    },
                    attributes: {
                        quantity: 12,
                        price: 2.5,
                        name: 'blue-shirt'
                    },
                },
            },
        },
    })
);

```

