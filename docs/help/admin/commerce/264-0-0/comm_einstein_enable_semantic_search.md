---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 645a9ff0222d610ef6acea4ad928ee804f2dd42d4538c31e9040c5a520a94d8f
title: Enable Semantic Search for Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_einstein_enable_semantic_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_enable_semantic_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1da6e85619b9fb973a757cc0a961c48355533f3a0d9850557cae93c471e494b4
description: Semantic search improves your search results by matching and returning items that are semantically related to a query. Semantic search requires a Content Security Policy (CSP) trusted site for the Commerce Einstein domain.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Semantic Search for Commerce

Semantic search improves your search results by matching and returning items that are semantically related to a query. Semantic search requires a Content Security Policy (CSP) trusted site for the Commerce Einstein domain.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
    
    Make sure that your store uses the default sorting for search results.
2. Select **Settings** | **Store**, and then click **Commerce Einstein**.
3. Turn on **Commerce Einstein** and **Semantic Search**.
4. After you turn on semantic search, update your search index.

#### See Also

- [Add a Content Security Policy (CSP) Trusted Site for the Commerce Einstein Domain](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_csp_trusted_site_add.htm&release=264.0.0&type=5 "Before you turn on storefront activity tracking and semantic search, add a trusted URL for the Commerce Einstein domain.")
- [Enable Commerce Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_deploy.htm&release=264.0.0&type=5 "Commerce Einstein features personalize shopper experiences, increase merchandiser productivity, and improve conversion. Enable Commerce Einstein so that merchandisers can turn on storefront activity tracking, turn on semantic search, and configure Einstein recommendations. Commerce Einstein deployment can take up to 24 hours to complete.")
- [AI-Powered Search for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_ai_search.htm&release=264.0.0&type=5 "Improve B2B store search experience with Einstein semantic search. Einstein semantic search reduces the occurrence of “no results found” pages, lowers bounce rates by providing a smoother shopping experience, and improves conversion rates. Einstein semantic search uses natural language processing to interpret queries and matches the information in the Product Name, Product Description, and Category Name fields with the terms entered in the query.")
- [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.")