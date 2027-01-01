---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0946b3384196037f652ac5c13358e5ba0b27580494cd79d90c6bdbfd331058e
title: Slots for Custom Toolbar and Header Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trade_planning_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd4a8174982aea4a832ad627e2f1906103107663c7923e06a0d8127acbce2dfd
description: Customize toolbar buttons and header elements in the TPM Trade Planning Lightning web component (LWC) by placing your own content in its named slots.
products:
  - Consumer Goods
release: "264"
---
# Slots for Custom Toolbar and Header Content

Customize toolbar buttons and header elements in the TPM Trade Planning Lightning web component (LWC) by placing your own content in its named slots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

The TPM Trade Planning LWC exposes named slots for the toolbar and the page header. To fill a slot, add an element inside the `cgcloud-tpm-trade-planning` tag and set its `slot` attribute to the slot name. Content that you place in a slot replaces the default content for that region of the page.

The icon, title, and all four toolbar slots appear on both Trade Calendar and Account Plan. To display different content on each page, check `getActiveBusinessObject()` or listen for the `tpm_businessobjectchange` event. The breadcrumbs and subtitle slots show only on Account Plan.

## Toolbar Slots

There are four slots. Two slots replace existing buttons, and two slots are empty by default.

`left-buttons`

The left toolbar region. The default content is the View dropdown menu. Content in the `left-buttons` slot replaces the View dropdown menu. To preserve view selection, build a custom picker by listening for the `viewlistchange` event, and call the `selectView(viewId)` method.

`center-buttons`

A reserved center region with no default content. Use the `center-buttons` slot to add a button without replacing any existing toolbar buttons.

`right-buttons`

The entire right toolbar region. The default content includes Print or Download, Refresh, Filter, view controls, P&L, Copy Promotions, and New Promotion. Content in the `right-buttons` slot replaces all of these buttons on both Trade Calendar and Account Plan. To preserve these actions, bind custom buttons to `refresh()`, `toggleFilter()`, `runViewAction()`, `print()`, `download()`, `newPromotion()`, `copyPromotion()`, and `goToAccountPlan()`.

`fullheight-buttons`

A region that spans the full height of the header row, with no default content.

This markup shows where each toolbar slot appears in the `cgcloud-tpm-trade-planning` tag.

```html
<cgcloud-tpm-trade-planning>
  <span slot="left-buttons">…</span>        <!-- replaces the View dropdown menu -->
  <span slot="center-buttons">…</span>      <!-- appears between the left and right regions -->
  <span slot="right-buttons">…</span>       <!-- replaces the entire right toolbar -->
  <span slot="fullheight-buttons">…</span>  <!-- spans the full height of the header row -->
</cgcloud-tpm-trade-planning>
```

## Header Slots

There are four header slots. Content that you add to a header slot isn't associated with an EAR code, so `setEARight()` doesn't hide or disable it. Control the visibility and enabled state of slotted content in your own component.

`icon`

The header icon.

`title`

The Trade Calendar or Account Plan title.

`breadcrumbs`

The page breadcrumbs. Available in the Account Plan view only.

`subtitle`

The page subtitle. Available in the Account Plan view only.

This markup shows where each header slot appears in the `cgcloud-tpm-trade-planning` tag.

```html
<cgcloud-tpm-trade-planning>
  <span slot="icon">…</span>         <!-- replaces the icon -->
  <span slot="title">…</span>        <!-- replaces the title -->
  <span slot="breadcrumbs">…</span>  <!-- replaces the breadcrumbs (Account Plan only) -->
  <span slot="subtitle">…</span>     <!-- replaces the subtitle (Account Plan only) -->
</cgcloud-tpm-trade-planning>
```

![Add a Promotions Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Add a Promotions Button

This markup adds a Promotions button to the `center-buttons` slot, so the existing toolbar buttons stay in place. When a user clicks Promotions, the button calls the `togglePromotionList` handler in your component.

```html
<cgcloud-tpm-trade-planning data-id="tradePlanning">
  <lightning-button
    slot="center-buttons"
    label="Promotions"
    icon-name="utility:list"
    onclick={togglePromotionList}>
  </lightning-button>
</cgcloud-tpm-trade-planning>
```