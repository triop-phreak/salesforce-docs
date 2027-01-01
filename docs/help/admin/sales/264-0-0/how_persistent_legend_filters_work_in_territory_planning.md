---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fefd14dbb931d15f6a65e386b4d151477684468b29c71a4a06f954096e5eb5a
title: How Persistent Legend Filters Work in Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/how_persistent_legend_filters_work_in_territory_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.how_persistent_legend_filters_work_in_territory_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 426411ada16c7d8880a81e490e79427ef6734c142c4b5652f19f1b1311067c7e
description: When you turn on filter persistence, each user's legend filters stay on that alignment after a refresh or a change in focus.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# How Persistent Legend Filters Work in Territory Planning

When you turn on filter persistence, each user's legend filters stay on that alignment after a refresh or a change in focus.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Sales Planning add-on license</td></tr></tbody></table>

Legend filters reset when a user refreshes the browser or sets focus on an alignment. That reset is the existing behavior. An org setting keeps the filters instead. The setting is off until a Salesforce admin turns it on. To turn it on, see [Turn On Persistent Legend Filters in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.turn_on_persistent_legend_filters_in_territory_planning.htm&release=264.0.0&type=5 "Keep each user's legend filters on an alignment after a browser refresh or a change in focus. The org setting is off until you turn it on.").

Saved filters belong to one user and one alignment. One user's filters don't change another user's view. In one alignment, a user saves filters for each area level, each geographic type, and each unit type. Cloning an alignment with saved filters applies those same filters to the clone.

After the setting is on, Territory Planning saves each change to a legend filter. Territory Planning restores those filters when the user returns to the alignment. If the user removes all filters, Territory Planning clears the saved filters for that legend.

Territory Planning checks saved filters when the user switches legend types or focus levels. The check uses the field name and the field formatting, in addition to the field position in the legend. If a field moves in the legend, Territory Planning updates the filter from the stored field name and formatting. If the field is no longer an alignment attribute, Territory Planning removes the filter and shows an error message.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_example.png)

Example

A user creates an area-level filter where records equal 0. The user refreshes the browser or sets focus. The filter is still applied.

1. **[Turn On Persistent Legend Filters in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.turn_on_persistent_legend_filters_in_territory_planning.htm&release=264.0.0&type=5)**  
    Keep each user's legend filters on an alignment after a browser refresh or a change in focus. The org setting is off until you turn it on.