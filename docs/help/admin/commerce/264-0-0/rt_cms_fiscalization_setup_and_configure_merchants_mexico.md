---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaf5c3183ea1ba30ef6c09504e01a041098d28e310f29a677d9c65772131351b
title: Setup and Configure Merchants - Mexico
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_setup_and_configure_merchants_mexico.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_setup_and_configure_merchants_mexico.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39c275ae5f94fe11e469d475ad48f6bd9248aefb38f3f5bbe6f001eb23c2e9e9
description: Configure the FiscalPop, product-level, and invoice location fields in Point of Sale CMS. The navigation path that you use depends on whether you’re a new merchant or a legacy merchant.
products:
  - Commerce
release: "264"
---
# Setup and Configure Merchants - Mexico

Configure the FiscalPop, product-level, and invoice location fields in Point of Sale CMS. The navigation path that you use depends on whether you’re a new merchant or a legacy merchant.

Create a FiscalPop account and get the merchant details that Point of Sale requires. See [FiscalPop Merchant Details for Mexico](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_merchant_details_mexico.htm&release=264.0.0&type=5 "To use Point of Sale in Mexico, merchants set up an account with FiscalPop. During setup, Point of Sale requires the Stamping URL, Auth Token, and Invoice URL from the merchant or from FiscalPop.").

1. For new merchants, go to **Integrations | Fiscalization** and create a configuration.
    
    Configure the FiscalPop authentication fields, the product-level fields (**IRS Catalog ID** and **Pedimento**), and the invoice location ZIP code. **Pedimento** is optional. Point of Sale populates the product ID automatically, so you don’t need to configure it.
    
    If you can’t create a configuration, switch to a merchant region that supports fiscalization. For example, a U.S. merchant region that doesn’t support fiscalization doesn’t let you create one.
2. For legacy merchants, go to **Store Management | Store Settings | Fiscal**.
    1. Expand **All**, and turn on or configure these settings.
        
        - **Enabling Fiscalization**
        - **Tax Identifier** (merchant tax ID)
    2. Expand **Mexico**, and configure the required fields.
        
        ![The required fields for configuring FiscalPop for Mexico](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_tax_id_mexico.png)

To print fiscal data on receipts and capture customer information at checkout, see [Configure Receipts and Layout - Mexico](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_receipts_and_layout_mexico.htm&release=264.0.0&type=5 "Add fiscal tags to your printed and email receipt templates so that receipts show fiscal data for Mexico. Then configure a layout that captures customer information at checkout.").