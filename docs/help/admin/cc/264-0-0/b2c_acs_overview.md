---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d52a34e584b8230bd14b3ac5a251f3f63b2829db0f1eab6ae76e1890d513b77b
title: Agentic Commerce Search for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b963bc35677b0df2920f5560b6a01d1fdcf7e67f4978b77b7953d0b6b9dff59
description: Agentic Commerce Search is a paid add-on for B2C Commerce that replaces native keyword search with an AI model. The model trains on your catalog, shopper behavior, and simulated queries to rank products by relevance and conversion automatically. Native B2C Commerce Search stays available until you turn on Agentic Commerce Search.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Agentic Commerce Search for B2C Commerce

Agentic Commerce Search is a paid add-on for B2C Commerce that replaces native keyword search with an AI model. The model trains on your catalog, shopper behavior, and simulated queries to rank products by relevance and conversion automatically. Native B2C Commerce Search stays available until you turn on Agentic Commerce Search.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Agentic Commerce Search maintains the index through two update modes. Incremental indexing, which runs every 15–60 minutes, processes only changed products. A full rebuild, which happens one time daily, reindexes the complete catalog. If categories, prices, refinements, locales, or variation deletions change and an incremental index no longer matches the catalog, you can trigger a full rebuild manually. To trigger a full rebuild manually, see [Generate Search Indexes](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_search_indexes.htm&language=en_US).

- **[How Agentic Commerce Search Affects Native B2C Commerce Search Features](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_introduction.htm&release=264.0.0&type=5)**  
    When Agentic Commerce Search for B2C Commerce is on, an AI model powers all standard product searches on your storefront. Some native B2C Commerce Search capabilities continue to operate independently and remain unchanged.
- **[Get Started with Agentic Commerce Search for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_get_started.htm&release=264.0.0&type=5)**  
    To use Agentic Commerce Search for B2C Commerce, first confirm the site prerequisites. Then ask your Salesforce onboarding engineer to prepare your production instance and turn on Agentic Commerce Search. Setup can take 2–8 weeks, during which you can configure sort options, filters, and merchandising rules in Business Manager.
- **[Configure Shopper Sort Options for Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_configure_sort_options.htm&release=264.0.0&type=5)**  
    Customize the sort options that shoppers see in search results when Agentic Commerce Search is on, including display names and sort order. Category pages use your B2C Commerce sort rules.
- **[Configure Search Refinements for Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_configure_filters.htm&release=264.0.0&type=5)**  
    Refinements in Agentic Commerce Search for B2C Commerce give shoppers filters to narrow browse results by attributes, such as brand, size, or price. Use Business Manager to configure these refinements at the catalog and category level.
- **[Merchandising Rules in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_merchandising_rules.htm&release=264.0.0&type=5)**  
    Merchandising rules give you control over specific search results in Agentic Commerce Search for B2C Commerce without replacing AI-driven ranking. Apply them to express business priorities the AI model doesn't address on its own, such as contractual placements, seasonal promotions, or sitewide catalog policies.
- **[Agentic Commerce Search Product Capabilities](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_product_capabilities.htm&release=264.0.0&type=5)**  
    Agentic Commerce Search for B2C Commerce includes two built-in AI capabilities that activate automatically after provisioning. Both require no admin configuration or manual activation.
- **[Troubleshoot Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_troubleshoot.htm&release=264.0.0&type=5)**  
    Diagnose and resolve common issues with search results and merchandising rules in Agentic Commerce Search for B2C Commerce. Stale results usually indicate an index lag. Rule issues usually trace back to schedule or scope mismatches.