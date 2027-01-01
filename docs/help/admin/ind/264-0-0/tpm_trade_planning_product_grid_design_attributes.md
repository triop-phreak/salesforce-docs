---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c2262e72e1ffdb4795ef0c9e36f77b505916342ecb4561cfb38418946a46676
title: Product Grid Design Attributes for the TPM Trade Planning Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trade_planning_product_grid_design_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_product_grid_design_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c1a14c205b61bdfbfdceea89a28c5daa4c82020a68f0fdba371b76d146c10d9
description: Configure the product fields that users filter on and the product-picker column layout for the Trade Calendar and Account Plan grids, with or without code.
products:
  - Consumer Goods
release: "264"
---
# Product Grid Design Attributes for the TPM Trade Planning Component

Configure the product fields that users filter on and the product-picker column layout for the Trade Calendar and Account Plan grids, with or without code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

The TPM Trade Planning Lightning web component (LWC) exposes two String properties that configure the product grid in the filter panel. In Lightning App Builder, the Aura wrapper shows them as design attributes. One attribute sets the product fields that users filter on, and the other sets the layout of the product-picker columns. These attributes are separate from the Account Plan download flag. The Trade Calendar grid and the Account Plan grid both read the product grid attributes. Set the attributes once, and they apply wherever the product grid appears.

## Product Grid Attribute Reference

This table lists the two product grid attributes, their names in the LWC and in the Aura wrapper, and what each attribute configures. Both attributes take a JSON-encoded string, not an object. If an attribute value isn't valid JSON, the grid ignores it and logs an error to the browser console.

   
| Attribute (`@api`) | Aura Attribute Name | Type | Configures |
| --- | --- | --- | --- |
| `products-grid-fixed-filters` | `productsGridFixedFilters` | String | A JSON array of product field API names that the product grid offers as fixed filters. |
| `products-grid-config` | `productsGridConfig` | String | A JSON array of column descriptors that set the source fields, widths, and sorting of the product-picker columns. |

## Configure Product Grid Attributes in Lightning App Builder

The supported no-code way to set the product grid attributes is through the TPM Trade Planning Aura wrapper (TradePlanningComponent), which shows as Trade Planning in Lightning App Builder. The Aura wrapper shows both product grid attributes and the Account Plan download flag as Lightning App Builder properties: **Products Grid Fixed Filters**, **Products Grid Configuration**, and **Account Plan - Enable Download Button**. A Salesforce admin edits these properties on the Lightning page without writing code.

When an admin adds the Trade Planning component to a Lightning page, Lightning App Builder fills in each property with its shipped default value, so override only the values that you want to change. These defaults come from the Aura wrapper's design file and apply only in Lightning App Builder. For the default value of each property, see [TPM Trade Planning Component Configuration and Customization](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_component.htm&release=264.0.0&type=5 "Use the TPM Trade Planning component to tailor the Trade Calendar and Account Plan pages. It’s available as part of the Trade Promotion Management (TPM) managed package. Add the TPM Trade Planning component to a Lightning page and configure it with no code, or wrap its exposed Lightning web component to customize it with code.").

The LWC itself isn't available to drag in Lightning App Builder. Its js-meta.xml file sets `isExposed=true` but declares no `<targets>`, so the LWC has no Lightning App Builder properties panel of its own. The design attribute properties exist only on the Aura wrapper, which is the component that a Salesforce admin adds to the Lightning page and configures. Embed the LWC directly only from your own custom wrapper.

## Set Product Grid Attributes in a Custom Wrapper

When you embed the TPM Trade Planning LWC in your own custom component, bind `products-grid-fixed-filters` and `products-grid-config` directly on `cgcloud-tpm-trade-planning` in your wrapper markup. Both attributes are plain `@api` String properties, so reuse your existing configuration JSON as is. Convert each array to a string with JSON.stringify(), and bind the resulting string.

A custom wrapper doesn't inherit the default values from Lightning App Builder. If you don't bind an attribute, the grid uses its built-in product grid configuration. To match the Lightning App Builder defaults, copy the default values into your custom wrapper.

The TPM Trade Planning LWC forwards both attributes unchanged to the Trade Calendar UI and the Account Plan UI. Those UIs pass the attributes to the React grid in the same way that the legacy Aura component did. Product grid JSON that worked with the legacy Aura component works with the TPM Trade Planning LWC without changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The product grid attributes are configuration properties that the grid reads once, when it first renders. They aren't reactive controls. No getter or action reconfigures the grid at run time. The LWC also doesn't dispatch a change event for the product grid attributes, unlike the Account Plan download flag, which dispatches `accountplandownloadbuttonenabledchange`.

![Bind Product Grid Attributes in a Custom Wrapper](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Bind Product Grid Attributes in a Custom Wrapper

This sample shows a custom wrapper that sets two fixed filters and a two-column product picker. The HTML template binds both attributes on `cgcloud-tpm-trade-planning`.

```html
<cgcloud-tpm-trade-planning
  data-id="tradePlanning"
  products-grid-fixed-filters={fixedFiltersJson}
  products-grid-config={gridConfigJson}>
</cgcloud-tpm-trade-planning>
```

The JavaScript class converts each configuration array to a JSON string. The fixed filters are the `criterion_1_product__c` and `pack_size__c` product fields. The product picker shows the product code at 40% width and the description at 60% width.

```javascript
// Strings, not objects. JSON.stringify your config.
fixedFiltersJson = JSON.stringify([
  'criterion_1_product__c',
  'pack_size__c'
]);
gridConfigJson = JSON.stringify([
  { column: { source: ['Consumer_Goods_Product_Code'], headStyle: { width: '40%' } } },
  { column: { source: ['Description_1'], headStyle: { width: '60%' } } }
]);
```

## Default Product Grid Attribute Values

These values are the defaults that **Lightning App Builder** applies to product grid attributes. They originate in the Aura wrapper design file. A custom wrapper doesn't receive these defaults. To match Lightning App Builder behavior, convert each value to a string by using `JSON.stringify()` and bind it in your custom wrapper.

The default value of `productsGridFixedFilters` provides four product fields as fixed filters.

```
[
        "criterion_1_product__c",
        "criterion_3_product__c",
        "pack_size__c",
        "container_size__c"
        ]
```

The default value of `productsGridConfig` defines four product picker columns: product code at 30% width, description at 40% width, pack size at 12% width, and container size with its unit at 18% width. The grid sorts by description in ascending order in every grid mode. The product code, description, and pack size columns are sortable. The container size column isn't sortable.

```
[
        {
        "column": {
        "source": ["Consumer_Goods_Product_Code"],
        "headStyle": { "width": "30%" },
        "cellStyle": {},
        "sorting": {
        "summary": { "ascending": true, "active": false, "sortable": true },
        "fixed": { "ascending": true, "active": false, "sortable": true },
        "dynamic": { "ascending": true, "active": false, "sortable": true },
        "search": { "ascending": true, "active": false, "sortable": true }
        }
        }
        },
        {
        "column": {
        "source": ["Description_1"],
        "headStyle": { "width": "40%" },
        "cellStyle": {},
        "sorting": {
        "summary": { "ascending": true, "active": true, "sortable": true },
        "fixed": { "ascending": true, "active": true, "sortable": true },
        "dynamic": { "ascending": true, "active": true, "sortable": true },
        "search": { "ascending": true, "active": true, "sortable": true }
        }
        }
        },
        {
        "column": {
        "source": ["Pack_Size"],
        "headStyle": { "width": "12%" },
        "cellStyle": {},
        "sorting": {
        "summary": { "ascending": true, "active": false, "sortable": true },
        "fixed": { "ascending": true, "active": false, "sortable": true },
        "dynamic": { "ascending": true, "active": false, "sortable": true },
        "search": { "ascending": true, "active": false, "sortable": true }
        }
        }
        },
        {
        "column": {
        "source": ["Container_Size", "Container_Size_Unit"],
        "headStyle": { "width": "18%" },
        "cellStyle": {}
        }
        }
        ]
```