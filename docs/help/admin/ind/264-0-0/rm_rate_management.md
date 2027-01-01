---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d7ca4f93487cb183b88cbd9d466bfa58e514097c02f9648309cb670ff8ee8f3
title: Configure Rate Pricing Calculations in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rate_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rate_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4271e9275116dab661378efe2b604b63ddba4f85ce11088e814a535f5140701f
description: Use Rate Management to easily define the rates for usage resources granted with the sellable product. Set up rates based on consumption of a usage resource. Define rate adjustments based on the consumption quantity of a usage resource. Use rating procedures to create precise formulas for calculating the final net rate and use the rating waterfall view to understand the rate breakup steps of the rating calculation process.
products:
  - Revenue Cloud
release: "264"
---
# Configure Rate Pricing Calculations in Revenue Cloud

Use Rate Management to easily define the rates for usage resources granted with the sellable product. Set up rates based on consumption of a usage resource. Define rate adjustments based on the consumption quantity of a usage resource. Use rating procedures to create precise formulas for calculating the final net rate and use the rating waterfall view to understand the rate breakup steps of the rating calculation process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

- **[Explore Rate Management in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rm_discover_and_explore.htm&release=264.0.0&type=5)**  
    Learn about the licenses required to use rate management and the personas each license supports. Understand the key terms and things to consider when you implement rate management for your organization.
- **[Rate Management Setup](https://help.salesforce.com/s/articleView?id=ind.rm_rate_management_setup.htm&release=264.0.0&type=5)**  
    Rate Management provides the key tools to manage rates for consumption-based products. To leverage these tools effectively, you must first complete the setup detailed in this section. This process represents our recommended base configuration and is a prerequisite for building any custom solution. It ensures essential procedures can be customized and data can be synchronized for accuracy. Complete all of the following steps before continuing to design your rating solution.
- **[Rating Procedures](https://help.salesforce.com/s/articleView?id=ind.rm_rating_procedures.htm&release=264.0.0&type=5)**  
    Rating procedures are customizable, ordered stacks of rating elements that are used to calculate the final net rate of a usage resource. Each rating element forms a step in a rating procedure. Rating elements call appropriate lookup tables to perform the rating calculations.
- **[Rating Discovery Procedures](https://help.salesforce.com/s/articleView?id=ind.rm_rating_discovery_procedures.htm&release=264.0.0&type=5)**  
    Rating discovery procedures fetch the binding objects, rate cards, rate card entries, and rate adjustments associated with multiple sellable products and usage resources related to a price book. Use the retrieved rate information to provide quotes for usage-based products to customers by using Quote and Order Capture and Asset Lifecycle.
- **[Rate Management Limits](https://help.salesforce.com/s/articleView?id=ind.rm_rate_mngmnt_limits.htm&release=264.0.0&type=5)**  
    Review the default limits for Rate Management components and their usage. To modify the set default values, ask your Salesforce admin to raise a support ticket.