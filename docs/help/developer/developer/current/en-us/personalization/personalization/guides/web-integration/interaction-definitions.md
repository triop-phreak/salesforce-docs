---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b1c39895c574c52ccc1ecda0bddb96a3746e94bfb7062280e8a99d0e081b4cb
title: Interaction Definitions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/interaction-definitions.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/interaction-definitions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 471f4f5ab78653d945d5cb03418d294dbb6d51ad4970856acc6c6c87dc0f484e
products:
  - Salesforce Personalization
---
# Interaction Definitions

The Salesforce Interactions SDK provides interactions names used to identify certain user interactions related to `Catalog`, `cart`, and `order` objects.

Interactions contain a reserved `name` property and value that Personalization uses to determine how to treat event data.

**important:** The Interactions documented in this article are available exclusively in the `SalesforceInteractions` namespace. In the `Evergage` namespace, Interactions are called Item Actions. For more information, refer to the [Item Actions](https://developer.salesforce.com/docs/marketing/personalization/guide/item-actions.md) documentation.

## Interactions in the Event API

An example of an event sent using the API within the Sitemap can be found in our [Example ecommerce Sitemap](https://developer.salesforce.com/docs/marketing/personalization/guide/example-sitemaps/ecommerce.md) within the `"product_detail"` pageType configuration. The following code sample includes the relevant code block. In this example, a listener has been mapped containing an `AddToCart` event that fires when the user clicks the DOM element referenced by the provided selector, `".add-to-cart"`.

```javascript
listeners: [
    SalesforceInteractions.listener("click", ".add-to-cart", () => {
        let lineItem = SalesforceInteractions.mcis.buildLineItemFromPageState("select.quantity-select option:checked");
        SalesforceInteractions.sendEvent({
            interaction: {
                name: SalesforceInteractions.CartInteractionName.AddToCart,
                lineItem: lineItem
            }
        });
    })
],
```

## Reserved Interaction Values

When tracking Catalog Object Interactions, Cart Interactions, or Order Interactions, you have to reference all values assigned to the `interaction.name` property from the `SalesforceInteractions` object. The `SalesforceInteractions` namespace provides the following objects.

- `SalesforceInteractions.CatalogObjectInteractionName`
- `SalesforceInteractions.CartInteractionName`
- `SalesforceInteractions.OrderInteractionName`

## Special Interaction Values

- `SalesforceInteractions.CatalogObjectInteractionName.QuickViewCatalogObject` - Similar to `CatalogObjectInteractionName.ViewCatalogObject` but stops the timer for the "background" item and starts a timer for the "foreground" item.
- `SalesforceInteractions.mcis.CatalogObjectInteractionName.StopQuickViewCatalogObject` - Stops the timer initiated by the "Quick View Item" interaction for the "foreground" item and restarts the timer for the "background" item.

`QuickViewCatalogObject` and `StopQuickViewCatalogObject` are used to accurately track view time in cases where a user "views" an item while already viewing a different item. An ecommerce category page that allows users to view individual products in a window can take advantage of these interactions. In the following example, the "background" item is the category and the "foreground" item is the product. A new page load stops both timers.

```javascript
{
    name: "Category",
        isMatch: () => new Promise((resolve, reject) => {
            let isMatchCat = setTimeout(() => {
                resolve(false);
            }, 50);
            return SalesforceInteractions.DisplayUtils.pageElementLoaded("#product-search-results", "html").then(() => {
                clearTimeout(isMatchCat);
                resolve(SalesforceInteractions.cashDom(".breadcrumb").length > 0);
            });
        }),
        interaction: {
            name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
            catalogObject: {
                type: "Category",
                id: SalesforceInteractions.DisplayUtils.pageElementLoaded(".breadcrumb .breadcrumb-item a", "html").then((ele) => {
                    return SalesforceInteractions.resolvers.buildCategoryId(".breadcrumb .breadcrumb-item a", 1, null, (categoryId) => categoryId.toUpperCase());
                })
            }
        }
    },
    listeners: [
        SalesforceInteractions.listener("click", ".quickview", (e) => {
            const pid = SalesforceInteractions.cashDom(e.target).attr("href").split("pid=")[1];
            if (!pid) {
                return;
            }

            SalesforceInteractions.sendEvent({
                interaction: {
                    name: SalesforceInteractions.CatalogObjectInteractionName.QuickViewCatalogObject,
                    catalogObject: {
                        type: "Product",
                        id: pid
                    }
                }
            });
        }),
        SalesforceInteractions.listener("click", "body", (e) => {
            if (SalesforceInteractions.cashDom(e.target).closest("button[data-dismiss='modal']").length > 0) {
                SalesforceInteractions.sendEvent({
                    interaction: {
                        name: SalesforceInteractions.mcis.CatalogObjectInteractionName.StopQuickViewCatalogObject,
                    }
                });
            } else if (SalesforceInteractions.cashDom(e.target).closest("#quickViewModal").length > 0
                && SalesforceInteractions.cashDom(e.target).find("#quickViewModal .modal-dialog").length > 0) {
                SalesforceInteractions.sendEvent({
                    interaction: {
                        name: SalesforceInteractions.mcis.CatalogObjectInteractionName.StopQuickViewCatalogObject,
                    }
                });
            }
        })
    ]
}
```

## Currently Supported Interactions

Only the `interactions` documented here are currently supported. Unless otherwise indicated, the following definitions apply to both the page config and Event API.

### CatalogObjectInteraction

#### View Catalog Object

```javascript
{
    interaction: {
        name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
        catalogObject: CatalogObject
    }
}
```

#### View Catalog Object Detail

```javascript
{
    interaction: {
        name: SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObjectDetail,
        catalogObject: CatalogObject
    }
}
```

#### Share

```javascript
{
    interaction: {
        name: SalesforceInteractions.CatalogObjectInteractionName.ShareCatalogObject,
        catalogObject: CatalogObject
    }
}
```

#### Comment

```javascript
{
    interaction: {
        name: SalesforceInteractions.CatalogObjectInteractionName.CommentCatalogObject,
        catalogObject: CatalogObject
    }
}
```

#### Favorite

```javascript
{
    interaction: {
        name: SalesforceInteractions.CatalogObjectInteractionName.FavoriteCatalogObject,
        catalogObject: CatalogObject
    }
}
```

#### Quick View Catalog Object

```javascript
{
    interaction: {
        name: SalesforceInteractions.CatalogObjectInteractionName.QuickViewCatalogObject,
        catalogObject: CatalogObject
    }
}
```

### CartInteraction

#### Add To Cart

```javascript
{
    interaction: {
        name: SalesforceInteractions.CartInteractionName.AddToCart,
        lineItem: LineItem
    }
}
```

#### Replace Cart

```javascript
{
    interaction: {
        name: SalesforceInteractions.CartInteractionName.ReplaceCart,
        lineItems: LineItem[]
    }
}
```

#### Remove From Cart

```javascript
{
interaction: {
    name: SalesforceInteractions.CartInteractionName.RemoveFromCart,
    lineItem: LineItem
  }
}
```

### OrderInteraction

**note:** Personalization accepts OrderInteractions other than the Purchase OrderInteraction but only the Purchase OrderInteraction updates a user's order in Personalization.

#### Purchase

```javascript
{
    interaction: {
        name: SalesforceInteractions.OrderInteractionName.Purchase,
        order: Order
    }
}
```

#### Preorder

```javascript
{
    interaction: {
        name: SalesforceInteractions.OrderInteractionName.Preorder,
        order: Order
    }
}
```

#### Cancel

```javascript
{
    interaction: {
        name: SalesforceInteractions.OrderInteractionName.Cancel,
        order: Order
    }
}
```

#### Ship

```javascript
{
    interaction: {
        name: SalesforceInteractions.OrderInteractionName.Ship,
        order: Order
    }
}
```

#### Deliver

```javascript
{
    interaction: {
        name: SalesforceInteractions.OrderInteractionName.Deliver,
        order: Order
    }
}
```

#### Return

```javascript
{
    interaction: {
        name: SalesforceInteractions.OrderInteractionName.Return,
        order: Order
    }
}
```

#### Exchange

```javascript
{
    interaction: {
        name: SalesforceInteractions.OrderInteractionName.Exchange,
        order: Order
    }
}
```

### Other Interactions

#### Stop Quick View Catalog Object

```javascript
{
    interaction: {
        name: SalesforceInteractions.mcis.CatalogObjectInteractionName.StopQuickViewCatalogObject,
    }
}
```

## Best Practices For Using Interactions

When using interactions, it’s important to keep the following best practices in mind:

- Only track interactions if they're necessary for personalization and targeting. Think about the personalization use cases you wish to execute and only map the interactions required for those specific use cases.
- Map no more than a few thousand unique interactions per dataset. Mapping any more leads to challenges when using the Personalization UI, including difficulties in selecting interactions from dropdown menus and slower report generation.
- Ensure interaction names have values you can reuse across users and sessions.
- When defining interaction names, avoid dynamically populating them to prevent inflated names with unexpected prefixes and suffixes.
- If you dynamically populate interaction names, ensure they stay consistent across sessions for any user.
- Refrain from automatically sending all events from other site analytics tools to Personalization, as it can result in a higher volume of events than necessary for personalization.
- Incorporating dynamic user information in interaction names can cause issues and must be avoided whenever possible.
