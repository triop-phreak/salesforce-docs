---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e91faa6b946eca9d26ea2b3c5a5130e8d85dcb2678c1bd545358d5724ef2c88b
title: Rate Adjustment Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_rate_adjustment_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_rate_adjustment_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 774d3c25d98932d663795b8d5698d413ef0124c91ad2039148ccdb39b2465792
description: The Rate Adjustment Matrix element calculates the rate of a usage resource based on the discounts configured for a set of custom conditions.
products:
  - Revenue Cloud
release: "264"
---
# Rate Adjustment Matrix

The Rate Adjustment Matrix element calculates the rate of a usage resource based on the discounts configured for a set of custom conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Create rating rules for a usage resource rated differently in different parts of the world. For example, data storage can be rated differently in Europe compared to the rest of the world, depending on service costs, taxes, and other government regulations.

- **[Rate Adjustment Matrix Variables](https://help.salesforce.com/s/articleView?id=ind.rm_element_rate_adjustment_matrix_variables.htm&release=264.0.0&type=5)**  
    To calculate discounts, use the RateManagementContext context definition and relate it to a custom rate adjustment matrix.
- **[Add the Rate Adjustment Matrix Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_rate_adjustment_matrix.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Rate Adjustment Matrix element to your rating procedure.