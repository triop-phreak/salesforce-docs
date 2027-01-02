---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a99f7d55e3170c51c1c43a2642388c5172713072f99a309747d284012c89b9e
title: Compare lightning-datatable and lightning-tree-grid for Data Display
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-table-vs-tree-grid.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-table-vs-tree-grid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc05071395e7ace814aa460b836e90503d3e1e0125f32020504cdc08d4ecc8dd
products:
  - Salesforce Platform
---
# Compare `lightning-datatable` and `lightning-tree-grid` for Data Display

These components are similar, but `lightning-tree-grid` has a chevron button that expands and collapses rows that have child records.

`lightning-datatable` uses the [Data Tables blueprint](https://www.lightningdesignsystem.com/components/data-tables/) from Salesforce Lightning Design System (SLDS) and provides an easy way to display your record data on desktop.

`lightning-tree-grid` uses the [Tree Grid blueprint](https://www.lightningdesignsystem.com/components/tree-grid/) from SLDS and enables you to display hierarchical data, grouping records into parent-child relationships.

**tip:** The Lightning Design System docs have examples of each component in different states.

Here’s a list of features supported by `lightning-datatable` and `lightning-tree-grid`.

| Feature                     | `lightning-datatable`                   | `lightning-tree-grid`                   |
| --------------------------- | --------------------------------------- | --------------------------------------- |
| Format columns by data type | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Custom data types           | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Header Actions              | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Row Actions                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Resize Columns              | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Select Rows                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Wrap or Clip Column Content | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Row Numbers                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| Column Sorting              | ![Yes](https://developer.salesforce.com/media/checkmark.png) | -                                       |
| Inline Editing              | ![Yes](https://developer.salesforce.com/media/checkmark.png) | -                                       |
| Infinite Scrolling          | ![Yes](https://developer.salesforce.com/media/checkmark.png) | -                                       |
| Expandable Rows             | -                                       | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

**note:** `lightning-datatable` and `lightning-tree-grid` aren’t supported on mobile devices.

**See Also**

- [_Salesforce Lightning Design System_: Displaying Data](https://www.lightningdesignsystem.com/guidelines/displaying-data/)
- [_Component Reference_: `lightning-datatable`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-datatable)
- [_Component Reference_: `lightning-tree-grid`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tree-grid)
