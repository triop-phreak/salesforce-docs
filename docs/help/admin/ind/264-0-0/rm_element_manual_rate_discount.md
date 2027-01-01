---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 225742593a5e89e75d46a7171eb4dbda0064183e53293510367291eac48fecae
title: Manual Rate Discount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_manual_rate_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_manual_rate_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 723979de09a958ba715aed91b9bf1d71848ab78eda0cc498289c4f81d8d16c46
description: The Manual Rate Discount element calculates the final price of a product after you manually enter the external discounts.
products:
  - Revenue Cloud
release: "264"
---
# Manual Rate Discount

The Manual Rate Discount element calculates the final price of a product after you manually enter the external discounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Manual discounts support adjustment types such as number, percentage, and currency. The adjustment type determines the type of calculation performed. For example, if you select the Amount adjustment type and the adjustment value is 10, a discount of US$10 is applied to the usage resource. Similarly, a 10% discount is applied to the usage resource's value if you select the Percentage adjustment type.

For example, create rating rules for users with a voucher that makes them eligible to receive an additional discount of 10% on all their consumption.

- **[Manual Rate Discount Variables](https://help.salesforce.com/s/articleView?id=ind.rm_element_manual_rate_discount_variables.htm&release=264.0.0&type=5)**  
    To calculate discounts, use the RateManagementContext context definition and map the variables to the relevant context tags.
- **[Add the Manual Rate Discount Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_manual_rate_discount.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Manual Rate Discount element to your rating procedure.