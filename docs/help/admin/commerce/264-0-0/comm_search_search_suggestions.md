---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d4e3e9417251cca3bfb017117fc28256f432a1da6c529ba2d55a721d32131e9
title: Search Suggestions for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_search_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_search_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efc043857b541df8f25cc7cb05b6b3464cd32079c183361e5bd317326fa3cb09
description: Search suggestions offer term and product suggestions, making it easier and faster for buyers to find relevant items.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Search Suggestions for B2B Stores

Search suggestions offer term and product suggestions, making it easier and faster for buyers to find relevant items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## ​​Term Suggestions

Recent search terms appear before the buyer begins typing, and term suggestions appear under the search bar as the buyer types.

 
| Feature | Description |
| --- | --- |
| Recent Suggestions | Terms that the buyer recently searched for appear under an empty search bar for logged-in buyers. Buyers don’t need to reenter the terms to see them. This feature is available when Commerce Einstein and Storefront Activity Tracking are enabled. See [Set Up Search Suggestions](https://help.salesforce.com/s/articleView?id=commerce.comm_search_setup_suggestions.htm&language=en_US&type=5). |
| Suggested Terms | Search terms appear under the search bar when the buyer types at least three characters. The terms can match the content of the products fields in the catalog or terms the buyer has searched for before. |

![See recent searches.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_recent_searches.png)

![See suggested searches.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_suggested_searches.png)

## ​​Product Suggestions

Bestselling products appear before the buyer begins typing, and product suggestions appear under the search bar as the buyer types.

 
| Feature | Description |
| --- | --- |
| Bestseller Products | Bestseller products appear before the buyer enters search terms. You assign bestseller products to a special category and then enter the ID of that category in the Search Box component. See [Set Up Search Suggestions](https://help.salesforce.com/s/articleView?language=en_US&id=commerce.comm_search_setup_suggestions.htm&type=5). |
| Suggested Products | Suggested products appear under the search bar when the buyer types at least three characters. |

![See bestseller products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_bestsellers.png)

![See suggested products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_product_suggestions.png)

#### See Also

- [Considerations for Product Searchability](https://help.salesforce.com/s/articleView?id=commerce.comm_search_considerations.htm&language=en_US)
- [Enable Semantic Search for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_enable_semantic_search.htm&language=en_US)