---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e2efc707629807472a52bd340f56ad145a1d57215e7886b58b9658591784428
title: How Colors Work in the Advertising Inventory Calendar Cells
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_calendar_cell_color_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_calendar_cell_color_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6da83bd2bdcc03b6b6a18a9a2908fe9ed32ee8acc6be55c9e1f59d3e1aa93112
description: Each cell in the advertising inventory calendar uses color to show how much you've booked a slot's inventory. Media planners can see at a glance whether inventory is available to sell, filling up, or fully committed without opening the cell.
products:
  - Media
release: "264"
---
# How Colors Work in the Advertising Inventory Calendar Cells

Each cell in the advertising inventory calendar uses color to show how much you've booked a slot's inventory. Media planners can see at a glance whether inventory is available to sell, filling up, or fully committed without opening the cell.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

The progress fill shows the booked proportion, and as bookings increase, the fill covers more of the cell. The colors apply for the calendar views of all media types. Admins configure the colors and their percentage ranges in the Ad Availability View Configuration record. They can adjust them to match your company's conventions.

The calendar calculates the booking percentage as booked capacity divided by total capacity for the slot. Each band maps to a status and a configurable color.

| Booking Level | Status | Default Color |
| --- | --- | --- |
| Up to 30% | Open | Green (#2E844A) |
| 31–70% | Partially Booked | Gray (#757575) |
| 71–100% | Fully Booked | Red (#BA0517) |
| Over 100% | Overbooked | Teal (#34EBD2) |

When an ad space has no capacity set up, the cell shows **Slots Not Available**.

These examples show how a cell's fill changes as bookings increase:

- 0% booked (clearly available): No progress bar fill.
- 30% booked (available, but filling): Progress bar in green filled to 30%.
- 50% booked (available, but filling): Progress bar in gray filled to 50%.
- 85% booked (booked): Progress bar in red filled to 85%.
- 100% or more booked (overbooked): Full progress bar in teal.

![Advertising Inventory Calendar displaying availability grids for different booking types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_inv_calendar_grid_colors.png)

Each cell in the inventory calendar grid displays a colored dot next to its label that matches the cell's progress bar. Because this dot remains visible even when the progress bar is empty, you can quickly determine a cell's status at a glance based entirely on its color.

The inventory calendar highlights the column header for the current date in blue. You can find today's date at a glance when you scroll through a long date range.

For information on configuring colors, see [Advertising Inventory Calendar Setup with Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure.htm&type=5&language=en_US).