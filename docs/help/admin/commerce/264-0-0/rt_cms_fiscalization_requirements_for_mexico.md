---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d55539bec0bff9f40b30d34d3d9e2d78ca531cd827cef5c418b5f52054dc95
title: Fiscalization Requirements for Mexico
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_requirements_for_mexico.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_mexico.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0ee5118f793abccd41ffccdfc7d3fe7ad0e876d846036466fd158d76b3749f9
description: Mexican tax rules require sellers to provide buyers with an electronic proof of payment. Point of Sale integrates with FiscalPop to ensure compliance with Mexico's fiscal requirements.
products:
  - Commerce
release: "264"
---
# Fiscalization Requirements for Mexico

Mexican tax rules require sellers to provide buyers with an electronic proof of payment. Point of Sale integrates with FiscalPop to ensure compliance with Mexico's fiscal requirements.

## Overview of Country-Specific Fiscalization

Mexican tax rules say that when a buyer pays for something, the seller must give them an electronic proof of payment. However, this receipt must first gain approval from the Tax Administration (SAT). Buyers have the right to request this electronic evidence at any point during the transaction process.

## Reporting Requirements

Point of Sale has seamlessly integrated with FiscalPop to make sure compliance with fiscal requirements in Mexico. All transactions, accompanied by necessary customer information (if available), are promptly transmitted to FiscalPop in real time for reporting purposes and to generate electronic proof of payment.

- **[FiscalPop Merchant Details for Mexico](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_merchant_details_mexico.htm&release=264.0.0&type=5)**  
    To use Point of Sale in Mexico, merchants set up an account with FiscalPop. During setup, Point of Sale requires the Stamping URL, Auth Token, and Invoice URL from the merchant or from FiscalPop.
- **[Setup and Configure Merchants - Mexico](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_setup_and_configure_merchants_mexico.htm&release=264.0.0&type=5)**  
    Configure the FiscalPop, product-level, and invoice location fields in Point of Sale CMS. The navigation path that you use depends on whether you’re a new merchant or a legacy merchant.
- **[Configure Receipts and Layout - Mexico](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_receipts_and_layout_mexico.htm&release=264.0.0&type=5)**  
    Add fiscal tags to your printed and email receipt templates so that receipts show fiscal data for Mexico. Then configure a layout that captures customer information at checkout.