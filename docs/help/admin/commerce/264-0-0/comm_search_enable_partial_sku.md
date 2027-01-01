---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97e6e07eebd057e8f0f0e38648fd887c1e649d415e70a38779d27aac93c0bc63
title: Enable Partial SKU Search in Your B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_enable_partial_sku.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_enable_partial_sku.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e939415c0064ee79e4bd1f617f6a6b0c793923e1dd9fb7567fd3b02c19c4109
description: Reduce "no results found" errors by enabling buyers to locate products using incomplete or unformatted SKUs. For example, buyers can search for a product with SKU "SKU:123-57-ABC" by entering "ABC", "57-AB", "1235", or "123-5". The search query matches the terms buyers enter to parts of the SKU, ignoring hyphens, underscores, spaces, periods, or slashes.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Partial SKU Search in Your B2B Store

Reduce "no results found" errors by enabling buyers to locate products using incomplete or unformatted SKUs. For example, buyers can search for a product with SKU "SKU:123-57-ABC" by entering "ABC", "57-AB", "1235", or "123-5". The search query matches the terms buyers enter to parts of the SKU, ignoring hyphens, underscores, spaces, periods, or slashes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If partial SKU search is enabled, buyers can find products without typing the whole SKU. Buyers see results after entering three characters, and the system can match up to 12 characters.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Search**.
3. Click the **Additional Settings** tab
4. Under the Search section, enable **Partial SKU Search**.
    
    To ensure accurate searches, store SKU values in either the Product Code or Product SKU fields in the Product Object. See [Product Fields](https://help.salesforce.com/s/articleView?id=commerce.om_product_fields.htm&language=en_US) .
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note

When you use semantic search, sort by Best Match to return the expected results. See [Add a Sort Rule](https://help.salesforce.com/s/articleView?id=commerce.comm_search_sort_rule_add.htm&language=en_US&type=5) and [Enable Semantic Search for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_enable_semantic_search.htm&language=en_US).

Run a full index update. See [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&language=en_US)