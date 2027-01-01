---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dff63970e16114c0e57872da00d25e1b9fdcf0335141ebec351cfc0c01717aa
title: Understand the Capacity Progress Bar in the Advertising Inventory Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_calendar_progress_bar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_calendar_progress_bar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29ab6bba7d27a00d65c3e95b7ce65191edc86e3c07b0a3c7a5974337c570d7fb
description: In the Advertising Inventory Calendar, each slot cell shows a progress bar in its date columns when capacity data is available for that slot. The bar shows how much of a slot's capacity is in use.
products:
  - Media
release: "264"
---
# Understand the Capacity Progress Bar in the Advertising Inventory Calendar

In the Advertising Inventory Calendar, each slot cell shows a progress bar in its date columns when capacity data is available for that slot. The bar shows how much of a slot's capacity is in use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

The progress bar shows the percentage of a slot's capacity that's in use, based on its total and available capacity:

Used capacity (%) = ((Total Capacity − Available Capacity) × 100) / Total Capacity

For example, a slot showing total capacity 100 and available capacity 25, fills the bar 75%.

When ad spaces share dimensions, they're combined into a single slot through grouping. More than one capacity record can apply to that slot. In this case, the calendar combines the records before calculating the progress bar. It adds up the total capacity of all the records, adds up their available capacity, and then uses these combined totals in the same formula. The slot shows one progress bar that reflects the total capacity usage across all the grouped ad spaces.