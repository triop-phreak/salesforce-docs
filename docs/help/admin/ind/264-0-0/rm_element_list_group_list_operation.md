---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c8730bc362f83654ffc0c6d1deb6e1f6b0c1e643cb898ccf54097160de14d1d
title: List Group and List Operation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_list_group_list_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_list_group_list_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0eaa4fe083af5718dad6b52650971c821df83534710041493e36413e4f8fe0d
description: A list group element filters items in a list based on the filter conditions and then performs further operations on the filtered lists. A list operation is always the first step in the list group and defines how items in the list are filtered.
products:
  - Revenue Cloud
release: "264"
---
# List Group and List Operation

A list group element filters items in a list based on the filter conditions and then performs further operations on the filtered lists. A list operation is always the first step in the list group and defines how items in the list are filtered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

When you create a list group, your first element, List Operation, defines how items in the list are filtered. The rating elements added later within the list group depend on the conditions applied.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Create a List Group element and filter the base rate based on the consumption over the base limit. For consumption over 100 units, give a 10% discount. Here’s how to configure your list group element and rating procedure.

- Ensure that you already created your rating procedure and configured rating settings.
- Add the List Group rating element to the procedure.
- In the list group, configure the list operation to filter consumption over 100 units.
- Add a calculation step and calculate the updated base rate after applying the 10% discount.

![List Group and List Operation elements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_list_group_and_list_operation.jpg)

In this image, we see that the list operation applied has the condition that the overage quantity must be greater than 100 units. When this condition is met, the rating procedure moves to the Formula-Based Rating element to calculate the net unit rate for the usage resource.

If a customer consumes fewer than 100 units of the usage resource, it doesn’t meet the condition, and the rating procedure skips this step altogether. When a customer consumes more than 100 units of usage resource, the procedure applies a discount of 10% to the net unit rate.

Simulate and verify the data that’s queried. When you activate the rating procedure, the Waterfall view shows every step of the rating calculation and the discounts applied.