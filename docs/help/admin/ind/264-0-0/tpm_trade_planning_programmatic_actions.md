---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3b40841da6742afbd040b370df0d808cec2054d09a430ddceb9bfddf7385064
title: Programmatic Actions for Triggering Toolbar Buttons from Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trade_planning_programmatic_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_programmatic_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5320b46f1e4a65d9d4a8b60ae73d5786aa7a1782e18f782355659370361a0852
description: Run toolbar actions in the TPM Trade Planning Lightning web component (LWC) from code with @api methods that route each call to the active business object.
products:
  - Consumer Goods
release: "264"
---
# Programmatic Actions for Triggering Toolbar Buttons from Code

Run toolbar actions in the TPM Trade Planning Lightning web component (LWC) from code with @api methods that route each call to the active business object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

The TPM Trade Planning LWC (cgcloud-tpm-trade-planning) exposes an @api method for each toolbar action except Debug, and for navigating between Trade Calendar and Account Plan. The component routes each call to whichever business object (BO) is active, Trade Calendar or Account Plan. One set of imperative methods covers both BOs, so your code never selects a BO.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important The `@api` methods on `cgcloud-tpm-trade-planning` are the only supported imperative entry points. Don't call `handle*` methods on the inner BO components directly. The inner components are private (`isExposed=false`), so subscriber orgs can't access them. Their method names are internal and can change without notice.

## Toolbar Action Methods

Each toolbar action method either routes to the active BO or targets one specific BO. The `refresh()`, `newPromotion()`, `toggleFilter()`, `selectView()`, and `runViewAction()` methods run on the active BO. The `print()`, `copyPromotion()`, and `goToAccountPlan()` methods target Trade Calendar. The `download()` and `goToTradeCalendar()` methods target Account Plan.

This table lists each toolbar action method, the BO that it routes to, and its effect.

  
| Method | Business Object (Routing) | Effect |
| --- | --- | --- |
| `refresh()` | Active BO | Refreshes the current grid. |
| `newPromotion()` | Active BO | Starts the new-promotion flow on the active BO. |
| `toggleFilter(show)` | Active BO | Opens or closes the filter panel. |
| `selectView(viewId)` | Active BO | Checks for unsaved changes and then selects the view. On Trade Calendar, the call is ignored while grid data is still loading. |
| `runViewAction(action, options)` | Active BO | Starts the view-controls flow. |
| `print()` | Trade Calendar | Prints the current Trade Calendar page. |
| `copyPromotion()` | Trade Calendar | Opens the Copy Promotions window, where the user selects promotions to copy in bulk (Mass Copy). |
| `goToAccountPlan()` | Trade Calendar | Goes to Account Plan. |
| `download()` | Account Plan | Call this method only while Account Plan is active. Before a user first opens Account Plan, the call is ignored. |
| `goToTradeCalendar()` | Account Plan | Call this method only while Account Plan is active. Before a user first opens Account Plan, the call is ignored. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

If a method is called before the component is ready, the call is ignored and the console displays "\[tpmTradePlanning\] <method>() called before the active business object was ready; ignored." After `getGridStatus().ready` is `true`, call methods.

## Read Accessors for the Active Business Object

Two read accessors on `cgcloud-tpm-trade-planning` work for both BOs. `getActiveBusinessObject()` returns the BO that currently owns the page. `getGridStatus()` returns a composite snapshot of the active grid.

  
| Method | Returns | Description |
| --- | --- | --- |
| `getActiveBusinessObject()` | `'TradeCalendar'` or `'AccountPlan'` | Indicates which BO currently owns the page. The value reflects in-place P&L or breadcrumb navigation, so it stays accurate after a switch from Trade Calendar to Account Plan. |
| `getGridStatus()` | `{ businessObject, status, calcStatus, rendered, ready }` | Returns a composite snapshot of the active grid, Trade Calendar or Account Plan. |

## Check Grid Readiness with getGridStatus()

To find out whether the grid is usable for either BO, call `getGridStatus()`. This method reads directly from the active BO. The `statuschange` event is dispatched again only from the statically mounted BO, so the event alone doesn't reflect the active BO after in-place navigation.

This table describes the fields in the object that `getGridStatus()` returns.

 
| Field | Description |
| --- | --- |
| `businessObject` | `'TradeCalendar'` or `'AccountPlan'`. |
| `status` | The BO lifecycle state: `'LOADING'`, `'VALID'`, `'SAVING'`, or `'ERROR'`. The value is `undefined` until the BO registers. |
| `calcStatus` | The server-side KPI recalculation job status on Account Plan (`'NONE'`, `'RECALC'`, or `'RELOAD'`) and on Trade Calendar (`''` or `'NONE'`). This property doesn't indicate whether the grid is loaded—for the initial load, use `status`, `rendered`, and `ready`. |
| `rendered` | `true` after the React grid app finishes its first render. |
| `ready` | `true` when `rendered === true` and `status === 'VALID'`. The TPM Trade Planning LWC uses the same condition to hide its loading indicator. |

getGridStatus() returns a synchronous snapshot. The snapshot shows the grid state at call time, and the method doesn't wait for the grid to be ready. To run code when the grid is ready, listen for statuschange or `calcstatuschange` and then read `getGridStatus().ready`. After an in-place switch to Account Plan, `calcstatuschange` is still dispatched for Account Plan, but `statuschange` isn't. To track Account Plan readiness after a switch, call `getGridStatus()` again.

## Run View Actions with runViewAction()

`runViewAction(action, options)` is the public entry point to the view-controls flow. The method handles the unsaved-changes check (**Stay**, **Discard Changes & Leave**, or **Save Changes & Leave**) and the name-input window internally, so your code never mounts the private view-controls window.

This table lists the actions that `runViewAction()` accepts. Only `'edit-filters'` reads the `options` parameter. For every other action, omit `options`.

  
| Action | Options | Effect |
| --- | --- | --- |
| `'new'` | Not used | Opens the **New View** window with an empty name field. |
| `'copy'` | Not used | Opens the **Copy View** window with the name field set to `<name> - Copy`. |
| `'rename'` | Not used | Opens the **Rename View** window with the current view name filled in. |
| `'save-as'` | Not used | Opens the **Save As** window with the name field set to the current view name. |
| `'delete'` | Not used | Opens the **Delete Views** window, where the user selects one or more views. |
| `'edit-filters'` | `{ viewId }` | Opens the filter panel. |

The `options.viewId` value has no effect on `'edit-filters'`, which always opens the filter panel. For `'new'`, `'copy'`, `'rename'`, and `'save-as'`, a user enters the view name in the `name-input` window. You can't set the name in code. The **Copy View** window fills in the name as the current view name followed by `- Copy`, and the **Save As** window fills in the **Rename View** name. For `'delete'`, a user selects the views to delete in the window, so that you can't pass a `viewsToDelete` array.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

When the active view has unsaved changes, `runViewAction()` first displays a window with **Stay**, **Discard Changes & Leave**, and **Save Changes & Leave** options. If a user selects **Stay**, or if the save fails, the requested action doesn't run. If a user discards or saves changes, the requested action also doesn't run automatically. Resolving unsaved changes and running the action are separate steps. To run the action in code, call `runViewAction()` again after the view is resolved. To determine when the view is resolved, listen for the `modifiedviewchange`, `isgriddirtychange`, or `viewchange` event. The `'edit-filters'` action skips the unsaved-changes check and opens the filter panel immediately. In earlier releases, the requested action continued automatically after a user discarded or saved changes. If a custom wrapper relies on that behavior, update it to call `runViewAction()` again after the view is resolved.

![Call Programmatic Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Call Programmatic Actions

This JavaScript sample calls each toolbar action method and both read accessors on the TPM Trade Planning LWC. The `getApi()` accessor in your custom wrapper returns the `cgcloud-tpm-trade-planning` component, which it locates by `data-id`. The comments describe what each call does.

```javascript
const api = this.getApi(); // <cgcloud-tpm-trade-planning>, located by data-id

api.selectView(viewId);        // select a view (checks for unsaved changes first)
api.runViewAction('new');      // open a view-controls window ('new', 'copy', 'rename', 'save-as', 'delete', 'edit-filters')
api.toggleFilter(true);        // open or close the active BO's filter panel
api.refresh();                 // refresh the active BO
api.print();                   // print (Trade Calendar)
api.goToAccountPlan();         // navigate from Trade Calendar to Account Plan
api.copyPromotion();           // open the Copy Promotions (Mass Copy) window (Trade Calendar)
api.newPromotion();            // start a new promotion on the active BO
api.download();                // download grid data (Account Plan)
api.goToTradeCalendar();       // navigate from Account Plan to Trade Calendar

api.getActiveBusinessObject(); // 'TradeCalendar' | 'AccountPlan'
api.getGridStatus();           // { businessObject, status, calcStatus, rendered, ready }
```