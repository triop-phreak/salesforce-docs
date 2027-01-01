---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee8d754e3bcf1995c6b95cc685dad3a576d1ece4b7cdc5eaad80ece6dfca5c76
title: Attribute-Based Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_attribute_based_price_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_attribute_based_price_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faec85bfaaa0730c2ec976d1f69d0ddc87babde8f500031a0f4e21c2f7c5efe9
description: To calculate a product's price based on its associated attributes, use the Attribute-Based Price element.
products:
  - Revenue Cloud
release: "264"
---
# Attribute-Based Discounts

To calculate a product's price based on its associated attributes, use the Attribute-Based Price element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

An attribute is a characteristic of a product, such as its price, color, material, or other relevant features. When you configure this price element, attributes can influence a product's price, thereby giving businesses greater control over how they sell specific products.

For example, imagine you want to offer different configurations for your printers, such as a standard printer versus a wireless printer. The key difference here is their configuration. By designating the configuration as a price-impacting attribute, you can offer different pricing based on the customer's selection.

- **[Set Price Impacting Attributes for Products](https://help.salesforce.com/s/articleView?id=ind.pricing_define_price_impacting_attributes.htm&release=264.0.0&type=5)**  
    Simplify the selling experience for your sales reps using price-impacting attributes when selling your product.
- **[Create Attribute Based Adjustments](https://help.salesforce.com/s/articleView?id=ind.pricing_create_attribute_based_adjustments.htm&release=264.0.0&type=5)**  
    Set up pricing rules that automatically adjust prices and offer discounts based on a product's price-impacting attributes by creating attribute-based adjustment records.
- **[Calculate Attribute-Based Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_attribute_based_discounts.htm&release=264.0.0&type=5)**  
    Determine the price of a product based on the discounts configured for selected price impacting attributes.
- **[Attribute-Based Pricing Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_attribute_based_pricing_limits.htm&release=264.0.0&type=5)**  
    Keep these guidelines in mind when configuring attribute-based adjustments.
- **[Considerations for Migrating Attribute-Based Adjustments](https://help.salesforce.com/s/articleView?id=ind.pricing_considerations_for_migrating_attribute_based_adjustments.htm&release=264.0.0&type=5)**  
    To prevent hash mismatch issues when you migrate attribute-based adjustment records across Salesforce orgs, follow this process.