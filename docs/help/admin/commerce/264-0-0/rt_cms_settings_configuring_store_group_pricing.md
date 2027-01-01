---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ee8a665449db4d1355bb5c5bcfa3f79d39bff435f423acfbc8ab90e4903569c
title: Configuring Store Group Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_configuring_store_group_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configuring_store_group_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d3017f65f912b9944d8608bd79261ed2a9e2ed824eb032cbc346b96283c1042
description: Define groups of stores in Point of Sale CMS that share product prices.
products:
  - Commerce
release: "264"
---
# Configuring Store Group Pricing

Define groups of stores in Point of Sale CMS that share product prices.

Store Groups allow merchants to define groups of stores that will share prices for products. It requires a dedicated pricing feed to be sent to store groups. Store-level pricing (set through Store Inventory) will supersede these prices and any prices not set at the store or store group level will default to the sale or list price.

## Prerequisites

- Modern POS App Build: 9.10.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: Yes, with [Offline Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feed_file_extracts.htm&release=264.0.0&type=5 "Offline feed files help the Point of Sale (POS) app function properly, where at least one online session is needed to download the required files.")

- **[Store Groups - CMS Configuration and Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_groups_cms_configuration_and_setup.htm&release=264.0.0&type=5)**  
    Configure Store Groups and pricing in Point of Sale CMS.
- **[Hierarchy of Store Pricing](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_hierarchy_of_store_pricing.htm&release=264.0.0&type=5)**  
    Determine how prices are calculated based on store, store group, sales price, and list price in Point of Sale CMS.
- **[View Store Pricing in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_view_store_pricing_in_retail_cloud.htm&release=264.0.0&type=5)**  
    See a store's price and related prices, such as list and sales prices, in the Point of Sale CMS.