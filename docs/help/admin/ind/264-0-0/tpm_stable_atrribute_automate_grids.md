---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6f60942aae1c08de6b898db0fa37082abb82c08dd5290679701b5e8d827b1a7
title: Use Stable Attributes to Automate Trade Promotion Management Grids
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_stable_atrribute_automate_grids.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_stable_atrribute_automate_grids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04cc4d95c8faa1380b29964e42d419e451ec2fcfb547b0c1783929eb9f98ff92
description: Use stable, versioned HTML data attributes to identify Trade Promotion Management (TPM) grids, rows, columns, cells, and Trade Calendar promotion groups in browser tests.
products:
  - Consumer Goods
release: "264"
---
# Use Stable Attributes to Automate Trade Promotion Management Grids

Use stable, versioned HTML data attributes to identify Trade Promotion Management (TPM) grids, rows, columns, cells, and Trade Calendar promotion groups in browser tests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightening Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

The attributes are available for grids on Promotion, Trade Planning and Account Plan P&L, Customer Business Plan, and Manage Products pages. They also cover the Trade Calendar promotion-group list. The attributes don’t change product behavior, calculations, stored data, permissions, or APIs.

## Why Use Stable Attributes for Automated Testing

Testing complex P&L calculations manually after release upgrades is time-consuming and prone to error. Automated browser tests for TPM Smart UI grids that rely on dynamic DOM child order, generated CSS class names, or pixel coordinates are vulnerable to breaking when the UI updates.

Stable, versioned HTML data attributes solve this by providing a reliable testing contract between the UI and your test automation scripts. Your browser automation tools can inspect grid values, verify calculations, and detect regressions after upgrades without failing due to layout or framework changes.

## Get Started

No Salesforce setup is required to turn on these attributes. They’re available on supported grids after you upgrade.

To automate testing using these attributes:

- Use a browser test automation tool that can open a Lightning page and query the Document Object Model (DOM) with CSS selectors.
- Open the TPM page that contains the grid or list you want to test, such as a promotion P&L or the Trade Calendar.
- Select the grid by `data-gridtype` and `data-gridversion`, then locate cells by labels, coordinates, or both.
- If the target isn’t in the DOM yet, scroll the virtualized viewport, wait for the new render, and query again.

You build and maintain the automation scripts. Use this attribute contract so your tests stay stable across upgrades.

## Supported Attributes

The HTML data attributes identify the grid and its rendered rows, columns, and cells.

 
| Attribute | Purpose |
| --- | --- |
| `data-gridtype` | Identifies the grid or list implementation. |
| `data-gridversion` | Identifies the automation contract version. The currently supported version is 1. |
| `data-row` | Identifies the zero-based logical row. |
| `data-column` | Identifies the zero-based logical column. |
| `data-row-label` | Contains the localized business label shown for the row. |
| `data-column-label` | Contains the localized business label shown for the column. |

## Supported Grid Types

Version 1 of the automation contract supports these `data-gridtype` values.

 
| Value | Grid |
| --- | --- |
| `pl` | P&L and default TreeGrid views |
| `vpc` | Volume Planning and product-oriented views |
| `trc` | Tactic Rate and Spend Planning views |
| `rbf` | Retail Budget and Finance views |
| `fund` | Fund Calculation views |
| `dynamic` | DynamicGrid and DynamicTable Connections |
| `list` | Trade Calendar promotion-group list |

DynamicGrid and DynamicTable both use the `data-gridtype` value of `dynamic`. If a page contains multiple dynamic tables, scope the selector to the relevant card, window, or section.

Supported pages include Promotion, Trade Planning and Account Plan P&L, Customer Business Plan, Manage Products, and the Trade Calendar list.

## Attributed Behavior

Select a grid by both `data-gridtype` and `data-gridversion`.

```javascript
const grid = document.querySelector(
        '[data-gridtype="pl"][data-gridversion="1"]'
        );
```

The row, column, and label attributes behave as follows:

- Header cells use `data-row="0"`. Body rows start at `data-row="1"`.
- Columns start at 0.
- Fixed and scrollable grid sections use one logical coordinate system.
- Checkbox columns participate in column coordinates and typically expose the localized included column label.
- To derive the business row label, the system skips the checkbox values.
- Labels are localized display values.
- Every rendered cell in a row repeats a `data-row-label`.
- Every rendered cell in a column repeats a `data-column-label`.
- Trade Calendar uses row coordinates and row labels only. Each row label contains the promotion-group name.

## Locate Grid Cells

Select a selector type based on whether your test identifies grid cells by business labels or logical positions.

- Prefer labels when the test knows the business names.
    
    ```javascript
    const cell = grid.querySelector(
                '[data-row-label="Gross Revenue"]' +
                '[data-column-label="Year Total"]'
                );
    ```
- Use coordinates when testing a position or distinguishing duplicate labels.
    
    ```javascript
    const cell = grid.querySelector(
                '[data-row="4"][data-column="7"]'
                );
    ```
- Combine a coordinate and a label when either value alone isn’t specific enough.
    
    ```javascript
    const cell = grid.querySelector(
                '[data-row="4"][data-column-label="Year Total"]'
                );
    ```
- Escape dynamic label values with `CSS.escape()` before adding them to a CSS selector.
    
    ```javascript
    const selector =
                `[data-row-label="${CSS.escape(rowLabel)}"]`;
    ```

## Work with Virtualized Grids

Trade Promotion Management grids use virtualization. Off-page rows and columns aren’t present in the DOM until you scroll them into view.

If the test doesn’t find the target, scroll the viewport, wait for the new render, and query again. Use a bounded number of attempts, and reacquire the element after you scroll.

Virtualization can replace DOM nodes during scrolling. Reacquire the target after each scroll. Also, reacquire the grid root after a filter or layout change replaces the grid.

**Grid scrolling example**

This helper works with TreeGrid, DynamicGrid, and DynamicTable.

```javascript
const nextFrame = () =>
        new Promise((resolve) => requestAnimationFrame(() => resolve()));
        
        async function findGridItem(grid, selector, maxMoves = 100) { 
        const viewports = [...grid.querySelectorAll('.ReactVirtualized__Grid')];
        
        for (let move = 0; move < maxMoves; move += 1) { 
        const item = grid.querySelector(selector);
        if (item) { 
        item.scrollIntoView({ block: 'center', inline: 'center' }); 
        return item;
        }
        
        let moved = false;
        for (const viewport of viewports) {
        const top = viewport.scrollTop;
        const left = viewport.scrollLeft;
        viewport.scrollTop += viewport.clientHeight;
        viewport.scrollLeft += viewport.clientWidth;
        moved ||= viewport.scrollTop !== top || viewport.scrollLeft !== left;
        }
        
        if (!moved) break;
        await nextFrame();
        }
        throw new Error(`TPM grid item not found: ${selector}`);
        }
```

Find a cell by labels:

```javascript
const grid = document.querySelector(
        '[data-gridtype="vpc"][data-gridversion="1"]'
        );
        
        const cell = await findGridItem(
        grid,
        '[data-row-label="Planned Increased Volume"]' +
        '[data-column-label="Year Total"]'
        );
```

Find a cell by coordinates:

```javascript
const cell = await findGridItem(grid, '[data-row="12"][data-column="18"]');
```

If the grid can already be scrolled away from its origin, reset all viewports before searching:

```javascript
for (const viewport of grid.querySelectorAll('.ReactVirtualized__Grid')) {
        viewport.scrollTop = 0;
        viewport.scrollLeft = 0;
        }
```

**Trade Calendar scrolling example**

Trade Calendar exposes promotion-group rows rather than cells.

```javascript
async function findTradeCalendarGroup(calendar, rowLabel, maxMoves = 100) {
        const viewport = calendar.querySelector('.ReactVirtualized__Grid');
        const selector = `[data-row-label="${CSS.escape(rowLabel)}"]`;
        
        viewport.scrollTop = 0;
        for (let move = 0; move < maxMoves; move += 1) {
        const row = calendar.querySelector(selector);
        if (row) return row;
        
        const top = viewport.scrollTop;
        viewport.scrollTop += viewport.clientHeight;
        if (viewport.scrollTop === top) break;
        await nextFrame();
        }
        throw new Error(`Trade Calendar group not found: ${rowLabel}`);
        }
        
        const calendar = document.querySelector(
        '[data-gridtype="list"][data-gridversion="1"]'
        );
        const group = await findTradeCalendarGroup(calendar, 'Northern Region');
```

## Considerations

- Labels are display values, not Salesforce record IDs.
- Duplicate labels require coordinates or surrounding context.
- Empty filler cells can have empty labels.
- Don’t rely on generated classes, inline styles, pixel positions, or DOM child order.
- These attributes support browser automation and DOM integration. They don’t replace supported Trade Promotion Management business APIs.