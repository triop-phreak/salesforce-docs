---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56b8bc1810648a8c657d299c9aae08fdc686774fae68ce877591ef673d2c7081
title: Configure Search Refinements for Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_configure_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_configure_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 453a8c9ac92e65119204cce853a87fdb9545d7dca9194b43f81e00b13834768a
description: Refinements in Agentic Commerce Search for B2C Commerce give shoppers filters to narrow browse results by attributes, such as brand, size, or price. Use Business Manager to configure these refinements at the catalog and category level.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Search Refinements for Agentic Commerce Search

Refinements in Agentic Commerce Search for B2C Commerce give shoppers filters to narrow browse results by attributes, such as brand, size, or price. Use Business Manager to configure these refinements at the catalog and category level.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Click App Launcher, then select **Merchant Tools** | **Products and Catalogs** | **Catalogs**.
2. Select the catalog to configure.
3. Select a category name or ID.
4. Click **Edit**.
5. Click the **Search Refinements Definitions** tab.
6. On the Search Refinements Definitions tab, add the attributes that you want to use as a filter.
    
    ![The Search Refinements Definitions tab in the catalog category editor in Business Manager showing the refinement attribute configuration fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_search_refinement_defs.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Value-type refinements can group similar values in one filter. Period-type refinements based on date or time ranges aren't available in Agentic Commerce Search.
7. Save your changes.

Shoppers can use the configured refinements to narrow category browse results in the storefront. Agentic Commerce Search preserves your existing refinement configuration when it's turned on.