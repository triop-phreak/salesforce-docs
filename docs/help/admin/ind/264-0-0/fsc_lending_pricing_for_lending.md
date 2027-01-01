---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f51b907ee2308bad79ded8ec2dabe647b6d62f5bb8378324d4d26c729624aa9
title: Pricing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_for_lending.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_for_lending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10316e5c0fea86433cdbef8e8788b9b81dbbe573ecc9dbab0d2747a77984dc81
description: Generate a loan offer for your applicants with pricing for Digital Origination for Lending. Define how price discounts are applied to your lending products using Product Configurator or Salesforce Pricing.
products:
  - Financial Services
release: "264"
---
# Pricing for Digital Origination for Lending

Generate a loan offer for your applicants with pricing for Digital Origination for Lending. Define how price discounts are applied to your lending products using Product Configurator or Salesforce Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

With [Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_introduction.htm&language=en_US), customize loan product pricing attributes that are dynamically adjusted to show applicants real-time loan offers. Transform your loan price policies into pricing procedures. Arrange procedure elements to calculate the final net price of a loan product.

With [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&language=en_US), customize loan product pricing attributes to show applicants three real-time loan offers.

To show applicants pricing from your external system, review [Omnistudio Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&language=en_US) to learn how to configure the Omnistudio components to meet your business needs.

To set up product configurator pricing for Digital Lending, create loan product pricing attributes that are dynamically adjusted to show applicants real-time personal loan offers based on the their application details. Create a personal loan product list rate record and Rate Adjustment By Credit Score custom object and records. Next, create a Product List Rate Decision Table and a Credit Score-Based Adjustment Decision Table. Then add the decision tables to the NGPDefaultRecipe pricing recipe. Finally, create a credit score attribute definition and assign it to the personal loan product classification. Hide the credit score attribute so that an applicant can't input a value. The DigitalLendingProductConfigurator Omniscript retrieves the applicant’s credit score.

- **[Use Case Example Pricing for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_for_lending_example.htm&release=264.0.0&type=5)**  
    Learn how to generate loan offers for borrowers and apply price discounts to products. This includes reviewing a customer scenario for a personal loan application and understanding the setup process.
- **[Set Up Pricing for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_for_lending_setup.htm&release=264.0.0&type=5)**  
    Assign pricing permissions, create Product List Rate records, Rate Adjustment by Credit Score object and records, and Decision Tables for Product List Rate and Credit Score Based Adjustment Decision Table.
- **[Product Configurator in Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_overview.htm&release=264.0.0&type=5)**  
    Customize loan product attributes that are dynamically adjusted and show applicants real-time product offers. Use the intuitive user interface of Product Configurator to select the right options for your loan products. View product details such as attributes, pricing, and purchasing options. Show complex loan offers to your customers efficiently.
- **[Salesforce Pricing for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_overview.htm&release=264.0.0&type=5)**  
    Salesforce Pricing is a comprehensive pricing solution. Users can create customized price adjustment methods that define how discounts are applied to your products and services. Use pricing procedures to price retail, wholesale, service, and rate-based lending products. Use pricing procedures to create formulas for calculating the final net price, and provide complete visibility into the pricing calculation process.