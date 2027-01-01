---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc5fc54457275459528163fe813dfb70be9635b0114d734a4e75e91c241afca0
title: Salesforce Pricing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78cb00c1e92bd7f6a76813a5e7176a6a62dfaa55a39e50bb9354706ec28cd849
description: Salesforce Pricing is a comprehensive pricing solution. Users can create customized price adjustment methods that define how discounts are applied to your products and services. Use pricing procedures to price retail, wholesale, service, and rate-based lending products. Use pricing procedures to create formulas for calculating the final net price, and provide complete visibility into the pricing calculation process.
products:
  - Financial Services
release: "264"
---
# Salesforce Pricing for Digital Origination for Lending

Salesforce Pricing is a comprehensive pricing solution. Users can create customized price adjustment methods that define how discounts are applied to your products and services. Use pricing procedures to price retail, wholesale, service, and rate-based lending products. Use pricing procedures to create formulas for calculating the final net price, and provide complete visibility into the pricing calculation process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Create an expression set and build a pricing procedure for your lending products by using pricing elements unique to Salesforce pricing, such as Pricing Setting and List Price elements. Pricing procedures contain the additional enhancements to expression sets, such as integration with context service and pricing waterfall support.

- **[Update Omnistudio Components to use Salesforce Pricing for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_use_salesforce_pricing.htm&release=264.0.0&type=5)**  
    The Omnistudio components use Product Configurator by default. To use Salesforce Pricing, update DigitalLendingApplicantIntake and DigitalLendingApplicantIntakeSecured Omniscripts to call the DigitalLendingViewOffer Omniscript, and update the DigitalLendingConfirmOffer and DigitalLendingConfirmOfferAAE Flexcards to call DigitalLending\_PricingEngineFinalOffer Integration Procedure.
- **[Create Pricing Procedure for Salesforce Pricing for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_create_pricing_procedure.htm&release=264.0.0&type=5)**  
    Pricing procedures are customizable, ordered stacks of pricing elements that are used to calculate the final net price of a product using the Pricing Procedure Builder. Create a pricing procedure and add elements.
- **[Add Pricing Elements to the Pricing Procedure for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_add_pricing_elements.htm&release=264.0.0&type=5)**  
    Pricing elements are the building blocks of a pricing procedure. Add an element to create a step in the pricing procedure. Use the Pricing Setting, List Price, and Price Adjustment Matrix elements to form logical steps in the pricing procedure for Digital Lending.

#### See Also

- [_Salesforce Help_: Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)
- [_Salesforce Help_: Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&type=5&language=en_US)