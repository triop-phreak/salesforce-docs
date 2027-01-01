---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09f11fd517f4e4e31024e8ad74aeede5032ef989c7ef5b604cf884b4b1a67573
title: TPM Trade Planning Component Configuration and Customization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trade_planning_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f9eb32a2bb3640a93c5b152c4cff300ec4ed641a8f78c85ece487cdf31693f0
description: Use the TPM Trade Planning component to tailor the Trade Calendar and Account Plan pages. It’s available as part of the Trade Promotion Management (TPM) managed package. Add the TPM Trade Planning component to a Lightning page and configure it with no code, or wrap its exposed Lightning web component to customize it with code.
products:
  - Consumer Goods
release: "264"
---
# TPM Trade Planning Component Configuration and Customization

Use the TPM Trade Planning component to tailor the Trade Calendar and Account Plan pages. It’s available as part of the Trade Promotion Management (TPM) managed package. Add the TPM Trade Planning component to a Lightning page and configure it with no code, or wrap its exposed Lightning web component to customize it with code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

## How the TPM Trade Planning Component Is Built

The TPM Trade Planning component renders the entire trade planning page: the header (icon, title, breadcrumbs, and subtitle), the Trade Calendar grid, and the Account Plan (P&L) grid. Users switch between Trade Calendar and Account Plan using the P&L toolbar button and the Trade Calendar breadcrumb.

The TPM Trade Planning component has two parts.

- **Aura wrapper component**—The container that you add to a Lightning page. The Aura wrapper is the Lightning App Builder entry point. It also supplies a runtime bridge that the Lightning web component (LWC) uses for some interactive flows.
- **Underlying Lightning web component**—The component that the Aura wrapper hosts. The LWC provides all the programmatic customization options: slots, events, access-rights (EAR) codes, and imperative `@api` methods.

In this guide, the Aura wrapper is `TradePlanningComponent` and the TPM Trade Planning LWC is `tpmTradePlanning`, which you reference in markup as `cgcloud-tpm-trade-planning`.

The standard configuration uses only the Aura wrapper and Lightning App Builder, and it meets the requirements of most implementations. When the standard configuration doesn't meet your requirements, use programmatic customization to wrap the LWC in your own component.

## Standard Configuration in Lightning App Builder

To use the standard configuration, add the TPM Trade Planning Aura wrapper component to any Lightning page in Lightning App Builder, and configure its properties without writing code. We recommend the standard configuration for most Salesforce orgs because it runs the component with full functionality, including flows that depend on the runtime bridge, such as Trade Calendar Mass Copy.

The Aura wrapper has global access and is available for all page types (`flexipage:availableForAllPageTypes`). The Aura wrapper mounts the LWC and passes the Lightning App Builder design attributes to the LWC. The LWC itself declares no Lightning App Builder targets, so the Aura wrapper is the component that you drag onto the page.

## TPM Trade Planning Component Properties

The TPM Trade Planning component has four Lightning App Builder properties. All four properties are optional and have default values, so override only the values that you want to change.

   
| Property (Design Attribute) | Type | Description | Default |
| --- | --- | --- | --- |
| **Products Grid Fixed Filters** (`productsGridFixedFilters`) | String (JSON array) | Product field API names that are offered as fixed filters in the product grid. | `["criterion_1_product__c","criterion_3_product__c","pack_size__c","container_size__c"]` |
| **Products Grid Configuration** (`productsGridConfig`) | String (JSON array) | Column layout of the product picker, including source fields, column widths, and sorting. | Four columns: Consumer\_Goods\_Product\_Code (30%), Description\_1 (40%, sorted), Pack\_Size (12%), and Container\_Size with Container\_Size\_Unit (18%) |
| **Account Plan - Enable Download Button** (`accountPlanDownloadButtonEnabled`) | Boolean | Shows or hides the Download button on Account Plan. The Download button exports KPI data as a CSV file. | `true` |
| **Account Plan - Product Fields in CSV Download** (`(productFields)` | String (JSON array) | Product2 field API names to include as extra columns in the Account Plan P&L CSV download and P&L grid. | `["Description_1__c"]` |

Both product grid properties are JSON-encoded strings. Enter a stringified array, exactly as the Lightning App Builder properties panel stores it. The product grid properties configure the product grid in the filter panel and apply to both the Trade Calendar grid and the Account Plan grid.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

In **Lightning App Builder**, the **Account Plan - Enable Download Button** (`accountPlanDownloadButtonEnabled`) property defaults to `true` in the .design file, which is the value that Lightning App Builder displays. The underlying `aura:attribute` and the LWC property default to `false`. When a Salesforce admin sets the switch on the Lightning page, the Aura wrapper passes the value to the LWC. The value controls whether the **Download** button appears on Account Plan. The LWC also writes the value to the Account Plan page state, so that the `AP_DOWNLOAD` access-rights check enables the button based on the latest value. An `AP_DOWNLOAD` override set by using `setEARight()` takes precedence over the page-state value for the enabled state.

In a custom LWC wrapper, set `account-plan-download-button-enabled` to `true` to display the **Download** button.

In a custom LWC wrapper, set product-fields on `<cgcloud-tpm-trade-planning>` to pass the value programmatically.

## Programmatic Customization with the Exposed LWC

When the standard configuration isn't enough, wrap the TPM Trade Planning LWC in your own custom component. The LWC is exposed to subscriber orgs (`isExposed=true`), so reference the LWC directly in your component markup and customize it through three options.

- **Slots**—Project your own content into the named slots of the component to add or replace toolbar buttons and header elements.
- **Events**—Bind to state-change events to respond to page activity, such as view changes, filter changes, calculation status, and unsaved changes.
- **Imperative methods**—Call the `@api` methods on the component to control it directly. For example, refresh the grid, navigate between Trade Calendar and Account Plan, run view actions, override button access rights, read page state, and check whether the grid is ready.

Interact only with the outer TPM Trade Planning LWC. The inner business object (BO) components, `tpmTradePlanningBO` and `tpmAccountPlanBO`, and the component registry are internal to the managed package (`isExposed=false`). Don't reference the inner components from your custom wrapper. A cross-namespace reference to a module that isn't exposed fails to compile in a subscriber org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The TPM Trade Planning LWC depends on a runtime bridge that only the Aura wrapper provides. A custom LWC that hosts the TPM Trade Planning LWC without the Aura wrapper in the mount path runs in fallback mode. The grid, events, access rights, and imperative API work normally. If your customization uses on-demand flows such as Trade Calendar Mass Copy, keep an Aura host in the mount path.

## TPM Trade Planning LWC Attributes

When you embed the TPM Trade Planning LWC in your own component, you can set these attributes. The Aura wrapper in Lightning App Builder exposes only the three properties listed earlier.

   
| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `business-object-type` | String | `'TradeCalendar'` | The page on which the component opens: `'TradeCalendar'` or `'AccountPlan'`. Set this attribute in markup and don't change it later. Users can still switch pages by using the **P&L** button and the breadcrumb. |
| `account-plan-download-button-enabled` | Boolean | `false` | Displays the **Download** button on Account Plan. In a custom wrapper, the button remains hidden unless you set this attribute to `true`. |
| `products-grid-fixed-filters`, `products-grid-config` | String (JSON) | `''` (built-in configuration) | See Product Grid Design Attributes. |
| `disable-loading-mask` | Boolean | `false` | When `true`, the loading spinner disappears as soon as the status is `'VALID'`, without waiting for the initial grid render. The spinner still appears while the status isn't `'VALID'`. |
| `product-fields` | String (JSON) | `'' (uses Description_1__c)` | `Product2` field API names for Account Plan P&L CSV download columns. Takes effect when `business-object-type="AccountPlan"`. Omit the `cgcloud` namespace prefix on package fields. |

## How the TPM Trade Planning LWC Routes Actions and Events

The TPM Trade Planning LWC is a complete facade over the Trade Calendar and Account Plan business objects. One set of slots, events, and methods covers both business objects, and the LWC routes each call automatically.

- **Shared actions**—Actions that exist on both business objects, such as refresh, new promotion, filter toggle, and view actions, go to the business object that currently owns the page. The facade tracks in-place navigation between Trade Calendar and Account Plan, so your code never selects a business object.
- **Business object–specific actions**—Print and Copy Promotions always go to Trade Calendar, and Download always goes to Account Plan, regardless of which business object is active.
- **Access-rights calls**—The code prefix determines the target. Codes that start with `TP_` go to Trade Calendar, and codes that start with `AP_` go to Account Plan. Set or read the access rights of a button regardless of which business object is active.
- **State-change events**—The facade listens to the active business object and dispatches those events again from the TPM Trade Planning LWC. Your wrapper listens for events in one place only.

![Reference the TPM Trade Planning LWC in Custom Code](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Reference the TPM Trade Planning LWC in Custom Code

To reference the TPM Trade Planning LWC from your custom wrapper, locate the component by a `data-id` attribute that you set rather than by its tag name. A `data-id` works regardless of the namespace prefix. .

This HTML markup adds the TPM Trade Planning LWC to your component template with a `data-id` value of `tradePlanning`.

```html
<cgcloud-tpm-trade-planning data-id="tradePlanning"></cgcloud-tpm-trade-planning>
```

This JavaScript accessor returns the TPM Trade Planning LWC. Reuse the accessor wherever your component calls the imperative API.

```javascript
// One accessor, reused everywhere that you need the imperative API
getApi() {
  return this.template.querySelector('[data-id="tradePlanning"]');
}
```

- **[Slots for Custom Toolbar and Header Content](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_slots.htm&release=264.0.0&type=5)**  
    Customize toolbar buttons and header elements in the TPM Trade Planning Lightning web component (LWC) by placing your own content in its named slots.
- **[Events for Listening to Page State](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_events.htm&release=264.0.0&type=5)**  
    Respond to state changes in the TPM Trade Planning Lightning web component (LWC), such as status, view, filter, and grid updates, by binding handlers to the change events that it dispatches.
- **[Edit and Access Rights for Toolbar Buttons](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_edit_access_rights.htm&release=264.0.0&type=5)**  
    Show, hide, or disable toolbar buttons in the TPM Trade Planning Lightning web component (LWC) by reading and overriding their edit and access rights (EAR) codes. An EAR override can't enable a button that the component disables for other reasons, such as missing promotion create access.
- **[Page-State API for Reading and Writing Properties](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_page_state_api.htm&release=264.0.0&type=5)**  
    For advanced cases, read or write reactive properties on the active business object in the TPM Trade Planning Lightning web component (LWC) with getProperty() and setProperty().
- **[Product Grid Design Attributes for the TPM Trade Planning Component](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_product_grid_design_attributes.htm&release=264.0.0&type=5)**  
    Configure the product fields that users filter on and the product-picker column layout for the Trade Calendar and Account Plan grids, with or without code.
- **[Configure Product Fields for the Account Plan P&L Download](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_configure_product_fields.htm&release=264.0.0&type=5)**  
    Add Product2 fields, such as product code, as extra columns in the Account Plan P&L grid and CSV download. Configure the fields on the Trade Planning component in Lightning App Builder.
- **[Programmatic Actions for Triggering Toolbar Buttons from Code](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_programmatic_actions.htm&release=264.0.0&type=5)**  
    Run toolbar actions in the TPM Trade Planning Lightning web component (LWC) from code with @api methods that route each call to the active business object.
- **[Sample Custom Wrapper for the TPM Trade Planning Component](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_customization_recipe.htm&release=264.0.0&type=5)**  
    Start a custom implementation from a sample wrapper that adds a toolbar button, handles events, and calls @api methods on the TPM Trade Planning LWC.