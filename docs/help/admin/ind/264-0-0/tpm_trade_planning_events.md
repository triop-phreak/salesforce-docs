---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08a7a413f5b89ccef1da0c84f4d692de9c949e0dd52cf4f61c0e3ec16b09426e
title: Events for Listening to Page State
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trade_planning_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11dfb959a4dc8c895c0e17f452f534dc563df20ad0a0ce6bcef61a6f33a8e451
description: Respond to state changes in the TPM Trade Planning Lightning web component (LWC), such as status, view, filter, and grid updates, by binding handlers to the change events that it dispatches.
products:
  - Consumer Goods
release: "264"
---
# Events for Listening to Page State

Respond to state changes in the TPM Trade Planning Lightning web component (LWC), such as status, view, filter, and grid updates, by binding handlers to the change events that it dispatches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

The TPM Trade Planning LWC (`cgcloud-tpm-trade-planning`) re-dispatches a defined set of state-change events from its internal business objects (BOs) as `CustomEvents` on itself. The event detail has the shape `{ property, oldValue, value }`. Read the new value from `event.detail.value`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Each event also fires once when the component loads, with oldValue undefined, so your handler receives the initial value. Changes made within the same animation frame are merged into one event that carries the latest value. Setting a property to its current string, number, or Boolean value fires no event.

## Bind Event Handlers

Bind your handlers directly on the `cgcloud-tpm-trade-planning` component. This markup binds handlers for eight of the events.

```html
<cgcloud-tpm-trade-planning
  onstatuschange={onStatus}
  onviewchange={onView}
  onviewlistchange={onViewList}
  onshowfilterchange={onShowFilter}
  onpromotionlistchange={onPromotionList}
  onpageearightschange={onEar}
  ondownloadinggridchange={onDownloading}
  onloadinggridchange={onLoading}>
</cgcloud-tpm-trade-planning>
```

## Where to Attach Listeners

The TPM Trade Planning LWC dispatches events with `bubbles` and `composed` set to `false`. Attach listeners to the `cgcloud-tpm-trade-planning` element itself. A wrapper several levels higher in the component tree doesn't receive the events. If an ancestor component needs the event data, handle the event on `cgcloud-tpm-trade-planning` and dispatch your own custom event.

Each event originates in an inner BO component, which the Source column of the Event Reference table names for reference only. The inner components are private (`isExposed=false`). Don't run `querySelector` on the inner components or attach listeners to them from your custom wrapper. Code that references a private inner LWC fails to compile in a managed-package subscriber org.

To find out whether an event came from Trade Calendar or Account Plan, track the active BO in either of two ways.

- Call `getApi().getActiveBusinessObject()`, where `getApi()` is the accessor in your wrapper that returns the `cgcloud-tpm-trade-planning` component.
- Listen for the `tpm_businessobjectchange` window event. The event fires when a user switches pages, and `event.detail.value` is `'TradeCalendar'` or `'AccountPlan'`. Add the listener by using `window.addEventListener()` in `connectedCallback()`, and remove it in `disconnectedCallback()`.

## Events After In-Place Navigation

When a user switches from Trade Calendar to Account Plan in place, the TPM Trade Planning LWC doesn't relay the `statuschange` and `internalreactapphasrenderedchange` events from Account Plan. To check whether Account Plan is ready after an in-place switch, poll `getGridStatus()` until ready is true. For later grid loads on Account Plan, use the `loadinggridchange` event only to know when a load starts (`true`) or ends (`false`). Read the result from the `treedatachange` event, where `event.detail.value.uiStatus.currentStatus` is `'VALID'` (rows loaded), `'EMPTY'` (no rows), or `'ERROR'` (load failed).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_tip.png)

Tip Don't read `getProperty('treeData')` inside the `loadinggridchange` event handler. On a failed load, `treeData` updates immediately after `loadingGrid` changes to `false`, so that the handler still sees the previous result. Instead, read the result from the `treedatachange` event.

All other Account Plan events are relayed during in-place navigation.

The `modifiedviewchange` event works the other way. Account Plan relays `modifiedviewchange` only after in-place navigation from Trade Calendar. The event isn't bound when the Account Plan BO is mounted directly.

## Event Reference

Each event in this table is emitted by the inner BO named in the Source column and dispatched again on `cgcloud-tpm-trade-planning` with an identical `event.detail`. In the Source column, TC BO means the Trade Calendar BO and AP BO means the Account Plan BO.

   
| Event | Source | Value (`event.detail.value`) | Fires When |
| --- | --- | --- | --- |
| `statuschange` | TC BO, AP BO. Not relayed from AP BO after in-place navigation. | `'LOADING' | 'VALID' | 'ERROR' | 'SAVING'` | The overall page state changes. |
| `internalreactapphasrenderedchange` | TC BO, AP BO. Not relayed from AP BO after in-place navigation. | Boolean | The grid finishes its first meaningful render. |
| `viewchange` | TC BO, AP BO | `{ id, name, isNew }` | A different view becomes active. |
| `viewlistchange` | TC BO, AP BO | `Array<{ id, label, selected, isNew }>` | The list of available views changes. |
| `viewnamechange` | TC BO, AP BO | String | The current view is renamed. |
| `showfilterchange` | TC BO, AP BO | Boolean | The filter panel opens or closes. |
| `isfiltersetchange` | TC BO, AP BO | Boolean | The filter gains or loses active criteria. |
| `calcstatuschange` | TC BO, AP BO | `| 'NONE' | 'RECALC' | RELOAD|` | Account Plan only: status of the server-side KPI recalculation job — 'None', 'Recalc' (job queued or running), or 'Reload' (job done; the Refresh button is enabled). Not related to grid loading. On the Trade Calendar the value is always '' or 'None'. |
| `isgriddirtychange` | TC BO, AP BO | Boolean | The grid gains or loses unsaved changes. |
| `modifiedviewchange` | TC BO, AP BO. Relayed from AP BO only after in-place navigation from Trade Calendar. | Boolean | The current view gains or loses unsaved filter changes. |
| `canaccessplchange` | TC BO | Boolean | The user gains or loses access to Account Plan. |
| `haspromotioncreateaccesschange` | TC BO, AP BO | Boolean | The user gains or loses permission to create promotions. |
| `enableprintchange` | TC BO | Boolean | The Print button becomes available or unavailable. |
| `enablecopypromotionchange` | TC BO | Boolean | The Copy Promotions button becomes available. |
| `pageearightschange` | TC BO, AP BO | `{ <code>: { visible, editable } }` | The access-rights (EAR) map updates. |
| `gearactiontoreopenchange` | TC BO, AP BO | `{ action, viewId, claimedBy }` | Internal signal for the component's own name-input window. Don't use this signal to drive logic. To run a view action after a user resolves unsaved changes, call runViewAction() again. |
| `promotionlistchange` | TC BO | `Array<{ id, name, template, status, startDate, endDate }>`. `name` is the promotion slogan, `template` is the calendar row (group) name, and status is the promotion phase. | The list of promotions in the active view changes. |
| `downloadinggridchange` | AP BO | Boolean | An Account Plan download starts or finishes. |
| `loadinggridchange` | AP BO | Boolean | The Account Plan grid starts or finishes loading. |
| `treedatachange` | AP BO | Object (the Account Plan tree data, including `uiStatus.currentStatus`) | The status of the Account Plan tree data changes. |
| `accountplandownloadbuttonenabledchange` | AP BO | Boolean | The Account Plan download setting from the Lightning page design attribute changes. |

![Handle a View Change](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Handle a View Change

This JavaScript handler runs when the active view changes. The handler reads the new view from `event.detail.value` and logs it to the console.

```javascript
onView = (event) => {
  const view = event.detail.value; // For example: { id, name, isNew }
  console.log('view changed:', view);
};
```