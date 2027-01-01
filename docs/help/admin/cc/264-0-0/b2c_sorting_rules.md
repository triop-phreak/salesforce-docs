---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e6823cd26bb6b17481f4c31cec12b0740e69e62627185dddcaa9d461a5b6543
title: Sorting Rules for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sorting_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sorting_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a39896dfa2ab6528889d624d91b887efeae4bcb3ab9fe51689e3f17c109f15e4
description: Use B2C Commerce sorting rules to control the order in which search results appear to help your customers quickly find the products they’re interested in.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sorting Rules for B2C Commerce

Use B2C Commerce sorting rules to control the order in which search results appear to help your customers quickly find the products they’re interested in.

There are several ways to use sorting rules on a site:

- Sorting for keyword searches: Applied to customer searches that use the keyword search box.
- Category sorting rules: Used to sort products in searches refined by a category. Category sorting rules are only available for navigation categories. Categories assigned to more than one site can have a different default sorting rule for the navigation catalog of each site.
- Storefront sorting options: Selected by customers to sort search results already returned by a category or keyword search. Any storefront sorting options that you configure appear in the Sort By dropdown list at the top of search results. All storefront sorting options are available site-wide.
- Dynamic attributes: Create dynamic attributes that combine different attributes with a specific weighting. You can also specify the default value for stale or undefined data.
- Keyword groups: Used to define extra sorting rules based on customer search terms.

Use sorting rules alone, in a campaign, or in an A/B test. Set a default sorting rule for a category in a storefront catalog, outside the context of a campaign or A/B test. Use sorting rules in a campaign to make sure that product search results appear in the order you specify as part of the campaign. Configure an A/B test segment that defines sorting rules that only apply to a segment of visitors.

Before you begin, it's important to understand how sorting rules work.

- **[How Sorting Rules Work](https://help.salesforce.com/s/articleView?id=cc.b2c_how_sorting_rules_work.htm&release=264.0.0&type=5)**  
    B2C Commerce Sorting rules enable you to control the presentation of search results to the customer. Use sorting rules to bring products to the attention of customers by having them appear at the top of search results. Use any attribute to sort search results or a weighted blend of multiple attributes. To blend multiple attributes, create dynamic attributes.
- **[Use Explicit Sorting](https://help.salesforce.com/s/articleView?id=cc.b2c_using_explicit_sorting.htm&release=264.0.0&type=5)**  
    Consider creating a custom sort for a specific page or section of a page on your B2C Commerce storefront.
- **[Create Sorting Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_sorting_rules.htm&release=264.0.0&type=5)**  
    Implement personalized sorting rules within your B2C Commerce storefront.
- **[Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5)**  
    Boost and bury rules influence product ranking in search keyword and category results while preserving standard relevance and sorting logic.
- **[Storefront Sorting Options](https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_sorting_options.htm&release=264.0.0&type=5)**  
    A storefront sorting option allows customers to sort search results already returned by a category or keyword search. Any storefront sorting options you configure in B2C Commerce appear in the Sort By dropdown list at the top of search results. All storefront sorting options are available site-wide.
- **[Predictive Sort](https://help.salesforce.com/s/articleView?id=cc.b2c_predictive_sort.htm&release=264.0.0&type=5)**  
    Use B2C Commerce Predictive Sort to deliver tailored and relevant search results to shoppers via the predictive intelligence powered by B2C Commerce Einstein.