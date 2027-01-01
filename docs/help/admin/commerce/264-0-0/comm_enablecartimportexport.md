---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0adcc762acc9e0ea9eeb1c29ad6e6695f28462c7f5c4f0c5b99d826b8b69b127
title: Enable Cart Import and Export in Your B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_enablecartimportexport.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_enablecartimportexport.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f66519bb6ee8df2ccf2dd7ea220a41cbc24d7ef5189f52c2b198a7772fcdc4
description: Quickly import or export cart items in bulk by using a CSV file. Enable this feature for your buyers from your store settings.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Cart Import and Export in Your B2B Store

Quickly import or export cart items in bulk by using a CSV file. Enable this feature for your buyers from your store settings.

Before you begin, enable advanced carts for B2B buyers. See [Enable Advanced Carts for B2B Buyers](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_enablemulticart.htm&release=264.0.0&type=5 "Configure your store to allow buyers to organize their purchases into independent project-based carts. To enable this feature, contact your Account Executive. After the advanced cart feature is enabled in your store, use Experience Builder to add advanced cart management components to your store.").

1. In the navigation sidebar, select a store from the Store dropdown.
2. Go to **Settings | Store**, and click **Cart**.
3. To allow cart imports, turn on **Bulk Product Import**.
    
    If you enable this feature, buyers in your store can import products into their carts from CSV files.
4. To allow cart exports, turn on **Export Carts**.
    
    If you enable this feature, buyers in your store can export SKUs, quantities, and other cart item details.
5. (Optional) Specify fields buyers can export to the cart export CSV file.
    1. In the Cart Export Fields section, click **Manage Fields**.
    2. Select up to 22 cart item fields you want to enable buyers to export.
        
        SKU and Quantity are mandatory cart item fields.
    3. Save your changes.