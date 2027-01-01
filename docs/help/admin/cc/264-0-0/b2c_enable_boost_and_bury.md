---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8c154cd79cb257b4aa27adac66dcb04843c81876cb421328f561d8d29db1020
title: Prepare Attributes for Boost and Bury Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_enable_boost_and_bury.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_enable_boost_and_bury.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9e82b793012c20f1dd4731e5cf5fb33282cae2b66c80289b7df88c7a43e3da2
description: Boost and bury rules in Visual Merchandising use attributes that you prepare on your B2C Commerce site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prepare Attributes for Boost and Bury Rules

Boost and bury rules in Visual Merchandising use attributes that you prepare on your B2C Commerce site.

Make sure that these features are turned on. See [Set Feature Switches (Toggles) in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&language=en_US) and [Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5 "Boost and bury rules influence product ranking in search keyword and category results while preserving standard relevance and sorting logic.").

- Enable Boost and Bury for Search
- Enable Product Type for Boost and Bury
- Enable Active Data for Boost and Bury

1. In Business Manager, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Visual Merchandising**.
2. Click **Preferences**.
3. Add each attribute that you plan to use as a target.
    
    Use only indexed attributes that are exposed to Visual Merchandising in rule criteria. See [Generate Search Indexes](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_search_indexes.htm&language=en_US).
    
    - To target rules by product type, add **Product Type**. In the rule conditions, select **Product**, **Product Bundle**, **Product Set**, or **Variation Base Product**.
    - To target rules by shopper behavior, such as sales velocity, orders, and revenue, add the Active Data attributes that you want to use. Custom Active Data attributes of any data type are also available.
    
    If a product attribute and an Active Data attribute have the same name, the product attribute takes precedence. If you have multiple attributes with the same attribute ID, then boost only one of the attributes.
4. Save your changes.
5. To make the attributes available as targets, rebuild the search indexes that Business Manager prompts you to rebuild.
    
    For example, if you add an Active Data attribute, then rebuild only the Active Data Search Index, not all search indexes. When the rebuilt index goes live, the rule cache refreshes.