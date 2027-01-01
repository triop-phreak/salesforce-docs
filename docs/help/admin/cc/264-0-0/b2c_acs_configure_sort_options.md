---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0aa29bbcc6d437ccc707170e8855ff3e8eabdf5559d232f0c5d00e4a0563534
title: Configure Shopper Sort Options for Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_configure_sort_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_configure_sort_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a87c22326e6b4211c59ddd8bf5faa004daaaaebbf27baa6222cd5792e963b3db
description: Customize the sort options that shoppers see in search results when Agentic Commerce Search is on, including display names and sort order. Category pages use your B2C Commerce sort rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Shopper Sort Options for Agentic Commerce Search

Customize the sort options that shoppers see in search results when Agentic Commerce Search is on, including display names and sort order. Category pages use your B2C Commerce sort rules.

Turn on Agentic Commerce Search before you configure sort options. See [Set Up Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_enable.htm&release=264.0.0&type=5 "Configure search settings, rules, and sorting options for Agentic Commerce Search for B2C Commerce from Merchant Tools in Business Manager. Confirm searchable attributes, the search index, and a test query.").

When Agentic Commerce Search is on, your storefront uses two ranking engines. Category pages use B2C Commerce native search. Keyword search uses Agentic Commerce Search. The storefront returns the sort options that match the engine for the page the shopper is on.

Agentic Commerce Search provides three built-in sort options for keyword search: Best Match, Price: High to Low, and Price: Low to High. You configure which options appear in the sort menu in search results, customize their display names, and set their order. Shopper sort selections override all merchandising rules, including rules for pinning products. You can also use custom sort rules. Each custom sort rule sorts products by a product attribute. See [Create Sorting Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_sorting_rules.htm&release=264.0.0&type=5 "Implement personalized sorting rules within your B2C Commerce storefront.").

## Configure Sort Options

Customize the display names for sort options in search results and set the default sort order for Agentic Commerce Search for B2C Commerce.

These sort options are available to shoppers during keyword searches. To configure sort options for category pages, see [Set the Category Default Sort](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_configure_sort_options.htm&release=264.0.0&type=5 "Set the default sort rule that B2C Commerce shoppers see first on each category page. Category pages use your Business Manager sort rules, and search results pages use your Agentic Commerce Search sort options.").

1. Click App Launcher, then select **Merchant Tools** | **Agentic Commerce Search** | **Sorting Options**.
    
    Alternatively, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), then select **Agentic Commerce Search**.
2. Click **Add New Sorting Rule**.
3. Select the rule from the **Sorting Rule** dropdown list.
    
    Best Match ranks products based on relevance and conversion likelihood. It's the default sort option and appears first until a shopper makes a selection.
4. Enter a display name for the sorting option in the **Display Name** field.
5. If you have multiple sorting rules, drag them to reorganize the default sort order.
    
    ![Sorting Options page in Business Manager showing sorting rules in their configured order with drag handles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_sort_options.png)
6. Save your changes.

Test each sort option on your storefront before launch, and again after indexing or replication. Products sort correctly only when they have a value for the attribute that the sort option uses.

## Set the Category Default Sort

Set the default sort rule that B2C Commerce shoppers see first on each category page. Category pages use your Business Manager sort rules, and search results pages use your Agentic Commerce Search sort options.

1. Click App Launcher, then select **Merchant Tools** | **Products and Catalogs** | **Catalogs**.
2. Select the catalog associated with the site.
3. Click the catalog ID or name.
4. Select a category name or ID.
5. Click **Edit**.
6. Click the **Sorting Rule** tab.
7. Select a sorting rule from the **Default Sorting Rule** menu.
    
    ![Sorting Rule tab in the catalog category editor in Business Manager showing the Default Sorting Rule dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_storefront_sorting_rule.png)
8. Click **Apply**.