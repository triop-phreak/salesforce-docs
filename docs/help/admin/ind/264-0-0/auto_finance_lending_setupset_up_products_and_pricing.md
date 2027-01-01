---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee88a07034b0e0d3897dca4cfcd3d15d54fb295554bafc90463f28a9ceee48d9
title: Catalogs and Products for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setupset_up_products_and_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_products_and_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3bc22a337b5589305f912daef9b9ba727f3e93ad73650e4f8711009d2e18d71
description: Loans and leases offered as financing options for vehicles or for assets such as car batteries are modeled as products in Automotive Cloud. Set up catalogs, categories, products, and attributes to design your financial product portfolio.
products:
  - Automotive
release: "264"
---
# Catalogs and Products for Vehicle and Asset Lending

Loans and leases offered as financing options for vehicles or for assets such as car batteries are modeled as products in Automotive Cloud. Set up catalogs, categories, products, and attributes to design your financial product portfolio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Configure Product Attributes for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_attributes.htm&release=264.0.0&type=5)**  
    Create attributes for your financial products to specify the maximum and minimum amount for a loan or lease, the validity of the offer, and the duration of a loan or lease. When customers and agents apply for a loan or lease, these attributes are displayed as options for selection and are also used to calculate the offers. Additionally, create a product attribute to specify the Omniscript name that’s used by the application to launch a guided flow during the application intake process for agents and customers.
- **[Create Attribute Picklists for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_attributes_picklists.htm&release=264.0.0&type=5)**  
    Create an attribute picklist and its related values for product attributes of data type Picklist. For example, loan term or lease term is a picklist-type attribute with possible values of 12 months, 24 months, or 48 months. The attribute values you specify are displayed as options to a customer or an agent and also used to calculate the offers during the application intake process.
- **[Create Product Classifications for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_classification.htm&release=264.0.0&type=5)**  
    Create product classifications for the different types of financial products that you offer for sale to your customers. When you relate specific attributes to a product classification, you can differentiate products at a granular level. For example, create a product classification for all loan type products and relate attributes such as loan term, maximum loan amount, and minimum loan amount. For each attribute, you can also specify a default value. All products that you create based on a classification automatically inherit the attributes.
- **[Create Catalogs and Categories for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_catalogs.htm&release=264.0.0&type=5)**  
    Create a product catalog and its related categories to categorize financial products in Automotive Cloud. For example, a banking institution can create a catalog to group all financial products. Users can further classify the suite of products with categories such as home loans, vehicle loans, and personal loans.
- **[Create Financial Products for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_products.htm&release=264.0.0&type=5)**  
    Model loans and leases for vehicles and assets as products in Automotive Cloud. You can create separate products for vehicle loans, vehicle leases, accessory loans, and accessory leases. When customers apply for a loan or lease, they select a financial product that you’ve set up.
- **[Assign Products to Categories for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_assign_products.htm&release=264.0.0&type=5)**  
    Add your financial products such as vehicle loans and leases to a category. The category helps differentiate your financial products from other products in your portfolio.