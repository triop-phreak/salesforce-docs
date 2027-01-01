---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 512061b67f085875eb2bfb6d188f5b5c5956888e8978eb79f0fd548595e036bc
title: Set Up Inventory Batch Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_setup_inventorybatchsearch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_setup_inventorybatchsearch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c84303a6425845d1259aef5a3cc5d484e308f8545230d2178b68cea45a00fb9e
description: Set up and configure Inventory Batch Management to search and manage inventory data based on batch details. Turn on Inventory Batch Management in Setup, and grant users the required permissions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Inventory Batch Search

Set up and configure Inventory Batch Management to search and manage inventory data based on batch details. Turn on Inventory Batch Management in Setup, and grant users the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

- **[Permissions for Inventory Batch Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_permissions.htm&release=264.0.0&type=5)**  
    Salesforce admins, inventory managers, partner users, and other users that manage inventory require permissions to set up and use Inventory Batch Search.
- **[Configure a Searchable Object for Inventory Batch Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_searchableobject.htm&release=264.0.0&type=5)**  
    Create a searchable object configuration to define the object that's the basis of the search experience. This configuration determines how the object's data is updated, parsed, aggregated, and displayed in both search criteria and results. You can reuse a searchable object configuration across multiple search criteria configurations. For Inventory Batch Search, use the Product Inventory Batch Searchable Field object. Use an activated copy of the Update Product Inventory Batch Searchable Field Values data processing engine (DPE) definition template to automatically sync the data.
- **[Create a Search Criteria Configuration for Inventory Batch Search](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_searchcriteria.htm&release=264.0.0&type=5)**  
    Create a search criteria configuration to design the inventory batch search experience for your users. You can define the fields from the searchable object that can be used as search criteria and shown in the search results. You can also define the display format of the search result and how search results can be filtered, grouped, aggregated, and sorted. For your inventory batch search experience, create a search criteria configuration based on the Product Inventory Batch Searchable Field object.