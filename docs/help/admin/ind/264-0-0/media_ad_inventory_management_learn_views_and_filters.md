---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3d0b53463d85e0183c30903a36f0463f064bced741fccca346727d97c8fdcac
title: Search and Navigation in Advertising Inventory Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_learn_views_and_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_learn_views_and_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd8c17865b91154aeacd4c43a1360d24b34977b6bee7146eeb778f458849d5fd
description: Use the advertising inventory calendar to evaluate availability, review past slots, and build proposals with visual indicators, dynamic filters, and direct record links.
products:
  - Media
release: "264"
---
# Search and Navigation in Advertising Inventory Calendar

Use the advertising inventory calendar to evaluate availability, review past slots, and build proposals with visual indicators, dynamic filters, and direct record links.

## Visual Timeline and Historical Inventory

The calendar provides a clear visual distinction between past, current, and upcoming dates:

- Current Date Highlighting: The calendar automatically highlights the column header for today’s date in blue. It gives you an immediate visual anchor when scrolling horizontally across extended date ranges.
- Historical Inventory (Read-Only Mode): All dates before today’s date appear in read-only mode to prevent accidental changes to past slots. While you can’t pitch, reserve, or edit slots on past dates, you can still:
    - Select past slots to view their booking details, demand type, and allocated capacities.
    - Open Demand Details to audit campaign history.
    - Access linked records (such as accounts and opportunities) through clickable fields.

## Inventory Filters and Plan Scoping

Use targeted filtering to narrow down large inventory volumes to relevant media products.

- Partial-name search: Quickly locate products, ad spaces, or media channels without typing full names.
    - The search triggers automatically after you enter three characters.
    - The search is case-insensitive and matches character strings located anywhere within the record name (not just prefix matches).
- The 'Products from this media plan' Toggle:
    - When you open the inventory calendar from a media plan, the toggle shows only the ad products in that active plan. It marks those products with an 'In Plan' label.
    - When you turn off the toggle, the calendar restores the full catalog view while retaining the 'In Plan' label on relevant inventory. The toggle is available only when you open the calendar from a media plan context.

## Multi-Page Sorting

Sort calendar rows in ascending or descending order by clicking the sort icon on eligible column headers. Here are some examples for the columns that you can sort:

 
| Column | Description |
| --- | --- |
| Media channel | Groups rows alphabetically by channel type such as Digital, Print, Radio, TV. |
| Creatives | Orders inventory by associated creative formats or dimensions. |
| Product | Sorts alphabetically by ad product name. |
| Ad Space | Sorts by specific ad space units or placements. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Sorting applies across the entire query result set, not just the rows currently visible on your active page. Pagination and page speeds remain optimized while maintaining complete alphabetical integrity.

## Demand Details and Clickable Record Links

Configured object names appear as clickable hyperlinks within the Demand Details panel. Clicking a link takes you directly to that record in Salesforce without losing your place in the calendar. Admins can define which Demand Details fields render as active hyperlinks via the ad availability view configuration record.