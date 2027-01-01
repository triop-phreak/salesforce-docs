---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 673499a2c381b68bfa43a696a93fd910dcbfb9dc7e24ddcb3720032e0ffa2903
title: Product Catalog Management Setup for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_product_catalog_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_product_catalog_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 671b4a0449f5d356dda432c287ffd8dd5343e591cbec6dd9d137825cbfba8cb4
description: Set up Product Catalog Management to help catalog administrators and product designers design and organize your company’s product portfolio. Based on the structure and rules of the product portfolio, key account managers can browse through catalogs, customize product attributes, and add products to sales agreements.
products:
  - Manufacturing
release: "264"
---
# Product Catalog Management Setup for Sales Agreements

Set up Product Catalog Management to help catalog administrators and product designers design and organize your company’s product portfolio. Based on the structure and rules of the product portfolio, key account managers can browse through catalogs, customize product attributes, and add products to sales agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Set Up Product Catalog Management

Assign the required permissions to catalog administrators and product designers to set up and use Product Catalog Management. Set up other Product Catalog Management configurations, such as page layouts and field access, as necessary.

See [Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&language=en_US).

## Design and Organize Product Portfolio

Catalog administrators and product designers define, organize, and manage the products that they sell. Here are the product catalog management features they use to design their product portfolio.

- [Catalogs and Categories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_catalogs.htm&language=en_US): Create catalogs to organize similar products. Create categories and subcategories to define hierarchical structures for organizing products within catalogs. Assign products to suitable catalog categories and subcategories.
- [Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&language=en_US): Define attributes to capture the properties, characteristics, and specifications of products. Organize similar attributes in attribute categories.
- [Product Classifications](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_classifications.htm&language=en_US): Create product classifications to define collections of similar attributes that describe the general properties of products. Easily assign attributes to products by creating the products based on product classifications.
- [Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&language=en_US): Create products to define stock-keeping units that have commercial value and can be sold to customers. Only products with Configure During Sale as True can be added to sales agreements by using the product discovery experience and the product configurator.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note As bundled products aren't supported with the revenue management features for sales agreements, you can't add bundled products to sales agreements.
- [Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&language=en_US): Define qualification rules to determine the qualification of products and product categories based on eligibility and availability criteria.