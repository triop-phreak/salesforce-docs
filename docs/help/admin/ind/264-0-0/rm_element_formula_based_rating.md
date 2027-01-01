---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255d92824694e103778b987f24f2203898eec08b1aed1af95f60c29748a11190
title: Formula-Based Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_formula_based_rating.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_formula_based_rating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4011e37a780020308d77c47be939e43bf89da5ada07c0e9d809169cefcdcb9d
description: The Formula-Based Rating element performs functions and mathematical calculations to generate the rate of a usage resource.
products:
  - Revenue Cloud
release: "264"
---
# Formula-Based Rating

The Formula-Based Rating element performs functions and mathematical calculations to generate the rate of a usage resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Provide a formula to update the net unit rate of the usage products by adding a constant number (3) to it.

- Add the Formula-Based Rating element to your rating procedure.
- In the Input Variable section, in the Calculation Formula field, add a mathematical formula by using context tags or constant resources.
- In the Output Variable field, specify the context tag that stores the calculation formula’s result.

Here, we're using the NetUnitRate context tag used to update the net unit rate of the usage resource by 3 units.

![Formula-Based Rating element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_formula_based_rating.jpg)