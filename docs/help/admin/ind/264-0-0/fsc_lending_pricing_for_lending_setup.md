---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78f3706a4a4c4e520049cc36674765b5991f2c4bd5bfc012443a0ad5c320c7c7
title: Set Up Pricing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_for_lending_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_for_lending_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42026049d0fe874d0023c2235de504e6d17338980bed622e00d316a58837c4f6
description: Assign pricing permissions, create Product List Rate records, Rate Adjustment by Credit Score object and records, and Decision Tables for Product List Rate and Credit Score Based Adjustment Decision Table.
products:
  - Financial Services
release: "264"
---
# Set Up Pricing for Digital Origination for Lending

Assign pricing permissions, create Product List Rate records, Rate Adjustment by Credit Score object and records, and Decision Tables for Product List Rate and Credit Score Based Adjustment Decision Table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Complete the common setup for Salesforce Pricing and Product Configurator. Then, set up Salesforce Pricing or Product Configurator, depending on the pricing solution that meets the needs of your org.

- **[Assign Permissions and Set Up Pricing for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_permissions.htm&release=264.0.0&type=5)**  
    Assign the Digital Lending, Salesforce Pricing, and Business Rules Engine permissions.
- **[Create Product List Rate Records for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_product_list_rate.htm&release=264.0.0&type=5)**  
    The Product List Rate object stores the list price of a product as a percentage. The List Rate field contains the base interest rate. Create one list rate for each product.
- **[Create Rate Adjustment By Credit Score Object](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_credit_object.htm&release=264.0.0&type=5)**  
    Create a Rate Adjustment By Credit Score custom object that represents the adjustments to list rates based on the client’s credit score.
- **[Create Rate Adjustment By Credit Score Records](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_credit_records.htm&release=264.0.0&type=5)**  
    Create the Rate Adjustment By Credit Score records that represent the adjustments to list rates based on the client’s credit score.
- **[Create a Product List Rate Decision Table](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_product_list_rate_decision_table.htm&release=264.0.0&type=5)**  
    Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for the records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, a custom object, or a custom metadata type.
- **[Create Credit Score Based Adjustment Decision Table](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_credit_decision_table.htm&release=264.0.0&type=5)**  
    Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for the records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.
- **[Create Rate Adjustment By Term Object](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_term_object.htm&release=264.0.0&type=5)**  
    Create a Rate Adjustment By Term custom object that represents the adjustments to list rates based on the loan term.
- **[Create Rate Adjustment By Term Records](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_term_records.htm&release=264.0.0&type=5)**  
    Create the Rate Adjustment By Term records that meet the needs of your company. The records represent the adjustments to list rates based on the loan term.
- **[Create a Term-Based Adjustment Decision Table](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_term_based_adjustment_decision_table.htm&release=264.0.0&type=5)**  
    Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for the records in your Salesforce org, or for the values that you specify. Rules are the records in a standard object, custom object, or a custom metadata type.
- **[Update the Price Recipe for NGPDefaultRecipe](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_price_recipe_update.htm&release=264.0.0&type=5)**  
    Update pricing recipes and associate data from selected Digital Lending objects with lookup tables. Salesforce Pricing gives users a predefined pricing recipe along with standard lookup tables used to create pricing procedures. Add the ProductListRateDT, CreditScoreBasedAdjustmentDT, and TermBasedAdjustmentDT lookup tables to the NGPDefaultRecipe pricing recipe.