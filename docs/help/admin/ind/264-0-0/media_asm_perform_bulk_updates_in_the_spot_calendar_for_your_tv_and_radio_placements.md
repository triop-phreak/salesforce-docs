---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a0eb9015731c8ee1ba14c43c60c9f3c0cfb4784fd1bbd8b9895800c7a7e3c76
title: Bulk Update TV and Radio Ad Placements in the Spot Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_perform_bulk_updates_in_the_spot_calendar_for_your_tv_and_radio_placements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_perform_bulk_updates_in_the_spot_calendar_for_your_tv_and_radio_placements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6ce46e637fca58974edef851f86df70b8abb4c83754deb9f57df9e7c12943e6
description: With the spot calendar, you can select and update ad spots for your TV and radio placements in your media planning grid.
products:
  - Media
release: "264"
---
# Bulk Update TV and Radio Ad Placements in the Spot Calendar

With the spot calendar, you can select and update ad spots for your TV and radio placements in your media planning grid.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

From the spot calendar, you can:

- Populate Spots to evenly distribute the requested units across the available spots.
- Manually distribute the requested units for a particular media placement across all the available spots in the selected time period.

To perform bulk ad placement updates in the spot calendar, follow these instructions:

1. If you're adding a TV placement, in the TV media placement grid, select **Spot** as the Sell Type, and click calendar view. If you're adding a Radio placement, in the Radio media placement grid, select the Calendar Plan Type.
2. After you've added your placement to the media plan, click and drag your cursor to select multiple spots. Alternatively, press Ctrl+Click (Windows) or Cmd+Click (macOS) on unselected cells. To deselect a cell, press Ctrl+Click (Windows) or Cmd+Click (macOS) on a selected cell.
    
    Press Esc to reset all selections and copied cells.
3. Under Actions, click **Edit Spots**, and enter the number of units in the Edit Spot Count field.
4. Click **Submit**.
5. To copy the spot count across cells, select the cells you want to copy, and click the copy icon or **Populate Spots**. Alternatively, select the cells, and press Ctrl+c (Windows) and Cmd+c for (macOS).
    
    If you click a single cell, then the cell becomes editable and your cell selections are reset. You can only copy cells within a single row. If the selection spans across multiple rows of cells, then the copy action is disabled.
6. To paste the spot count in cells within the placement or in another placement, select the cells where you want to paste the values and click the paste icon. Alternatively, select the cells and press Ctrl+v (Windows) and Cmd+v (macOS).