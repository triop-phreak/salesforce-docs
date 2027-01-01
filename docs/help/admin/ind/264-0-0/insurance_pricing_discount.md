---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb7326c3bfbd99b19e6187f58c33cd9c051da7b2358e544d3a34a9d7c511dbaf
title: Pricing Discount for Multiroot Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_pricing_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_pricing_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99c8bdb3f2612de5abb74f1a6e5faabff094f03231d7e9d0f0e1c9afd0ace7d8
description: To calculate discounts and reprice premiums during the issuance and endorsement of multiroot quotes, use the Pricing Discount out-of-the-box solution. Enable the PricingDiscountIntegProcName custom setting to use this solution in the Insurance Commercial Quote Lightning web component.
products:
  - Insurance
release: "264"
---
# Pricing Discount for Multiroot Quotes

To calculate discounts and reprice premiums during the issuance and endorsement of multiroot quotes, use the Pricing Discount out-of-the-box solution. Enable the PricingDiscountIntegProcName custom setting to use this solution in the Insurance Commercial Quote Lightning web component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Insurance Industries managed package.</td></tr></tbody></table>

This solution uses an integration procedure and an expression set or calculation procedure to determine discounts and reprice premiums based on the number of root products added to or removed from a multiroot quote. It reduces manual work, minimizes errors, and ensures accurate discounts, resulting in competitive pricing that enhances customer satisfaction and sales.

- **[Set Up Pricing Discount for Multiroot Quotes](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_pricing_discount.htm&release=264.0.0&type=5)**  
    Pricing Discount is an out-of-the-box solution used for calculating discounts on premiums for multiroot quotes. Your users can set up how discounts are calculated and applied to root-level products during the rating process.
- **[Enable Pricing Discount for a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_pricing_discount.htm&release=264.0.0&type=5)**  
    Configure the custom setting that enables ‌pricing discount support in your Lightning web component.
- **[Calculate Pricing Discount for a Commercial Multiroot Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_calculate_pricing_discount.htm&release=264.0.0&type=5)**  
    Add or remove a product to a commercial quote to calculate the discounted premium for the quote. You can recalculate the premium every time you add or remove products.

#### See Also

- [Commercial Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quoting_613425.htm&language=en_US)