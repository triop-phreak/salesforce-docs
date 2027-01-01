---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba2f468d0d618f3b6e3635611d734cb3226cab7c5aef7dfe24ce584240bf6c31
title: Keyword Searches for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_keyword_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_keyword_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62453ceab721948c92f3632f6c4de0660f730a0f71153e5fd8c5dcea5381864d
description: Keyword searching is how most customers use your storefront to find the products they’re interested in buying. To create a large and accurate search index, specify the searchable product attributes and configure relationships using search dictionaries. When an item is searched for, B2C Commerce runs through a search process, gathers the results, and applies a sorting rule that defines how to display the respective results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Keyword Searches for B2C Commerce

Keyword searching is how most customers use your storefront to find the products they’re interested in buying. To create a large and accurate search index, specify the searchable product attributes and configure relationships using search dictionaries. When an item is searched for, B2C Commerce runs through a search process, gathers the results, and applies a sorting rule that defines how to display the respective results.

![Keyword search processing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_search_slide_07.gif)

- **[Search Term Completion](https://help.salesforce.com/s/articleView?id=cc.b2c_search_term_completion.htm&release=264.0.0&type=5)**  
    Use B2C Commerce to provide search suggestion capabilities in your storefront application. While customers are entering text into the storefront search box, suggestions appear, helping them to locate items faster.
- **[Configure Searchable Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_searchable_attributes.htm&release=264.0.0&type=5)**  
    When a search query is entered in B2C Commerce, only product or content attributes that are configured as searchable attributes are searched, and only products or content assets that contain the search term in a searchable attribute are returned in search results. If the searched term is contained in an attribute that isn't a searchable attribute, the product isn't returned in the search results.
- **[Search Redirects](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_search_redirects.htm&release=264.0.0&type=5)**  
    Use the B2C Commerce guided search redirect feature to direct a customer to a particular page, URL, or pipeline when they enter a search term. When the customer searches on a term, for example, the redirect returns a specific page, instead of returning product search results for the entered search keyword. With search redirects, you have more control over what customers see, enhancing their buying experience, and directing them to content or products that increase the likelihood of a purchase.