---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aba7a6ef2571a4d6e7ba96a6ba1eb2b0da95b50fc71ecfe2c89848178af4cbe
title: Page-State API for Reading and Writing Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trade_planning_page_state_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_page_state_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d472bcf87952dfd9c46f982eac418c4576b011609e022b611289087d7692a7f
description: For advanced cases, read or write reactive properties on the active business object in the TPM Trade Planning Lightning web component (LWC) with getProperty() and setProperty().
products:
  - Consumer Goods
release: "264"
---
# Page-State API for Reading and Writing Properties

For advanced cases, read or write reactive properties on the active business object in the TPM Trade Planning Lightning web component (LWC) with getProperty() and setProperty().

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

The TPM Trade Planning LWC (`cgcloud-tpm-trade-planning`) provides two `@api` methods for page state: `getProperty()` and `setProperty()`. Both methods route to whichever business object (BO) is active, Trade Calendar or Account Plan, so your code never selects a BO. Use the page-state API for advanced cases that the named action methods, slots, and events don't cover.

## Read Properties

Call `getProperty()` with a property name to read a reactive property on the active BO. For example, `getProperty('viewName')` returns the name of the current view, and `getProperty('isFilterSet')` returns `true` when the filter has active criteria.

Account Plan properties are read the same way when Account Plan is the active BO. For example, `getProperty('treeData')` returns the Account Plan tree data, including its status in `uiStatus.currentStatus`. The value is `null` until the grid loads.

If the property name doesn't exist on the active BO, the method throws an error. For example, calling `getProperty('treeData')` while Trade Calendar is active throws an error. A return value of `undefined` means that the active BO isn't ready yet.

You can read these properties on each business object (BO):

- **Trade Calendar:** `status`, `view`, `viewList`, `viewName`, `showFilter`, `isFilterSet`, `modifiedView`, `canAccessPL`, `hasPromotionCreateAccess`, `enablePrint`, `enableCopyPromotion`, `calcStatus`, `isGridDirty`, `promotionList`, and `pageEARights`
- **Account Plan:** `status`, `view`, `viewList`, `viewName`, `showFilter`, `isFilterSet`, `modifiedView`, `hasPromotionCreateAccess`, `calcStatus`, `isGridDirty`, `downloadingGrid`, `loadingGrid`, `treeData`, `accountPlanDownloadButtonEnabled`, and `pageEARights`

Returned objects and arrays are read-only shared state. Don't change them—copy them first, for example, `{ ...api.getProperty('view') }`.

## Write Properties

Call `setProperty()` with a property name and a value to write a reactive property on the active BO. Use `setProperty()` only for UI-state flags that don't trigger a server callout, such as `showFilter`. For any change to server state, use the named action methods instead.

By default, the TPM Trade Planning LWC batches property-change notifications with a requestAnimationFrame (rAF) coalescer, so listeners receive the change on the next animation frame. `getProperty()` returns the new value immediately. To notify listeners right away, pass true as the third argument: `setProperty(name, value, true)`.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important To select a view or run a view action, call selectView() or runViewAction() instead of writing selectedViewId or viewAction with setProperty(). Those properties are internal action triggers. Writing viewAction directly skips the unsaved-changes check and the name-input window, which can leave the page in an inconsistent state.

![Read and Write Page-State Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Read and Write Page-State Properties

This JavaScript sample reads two Trade Calendar properties, opens the filter panel, and reads an Account Plan property. The `getApi()` accessor in your custom wrapper returns the `cgcloud-tpm-trade-planning` component, which it locates by `data-id`. The comments show sample return values.

```javascript
const api = this.getApi(); // <cgcloud-tpm-trade-planning>, located by data-id

// Read
api.getProperty('viewName');    // 'Atlanta Q4'
api.getProperty('isFilterSet'); // true

// Write a UI-state flag that doesn't drive a callout.
// Pass true as the third argument to notify listeners right away.
api.setProperty('showFilter', true, true);

// Read Account Plan properties only when Account Plan is the active BO
api.getProperty('treeData'); // { uiStatus: { currentStatus: 'VALID' }, ... }
api.getProperty('treeData')?.uiStatus?.currentStatus; // 'VALID'
```