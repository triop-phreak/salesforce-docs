---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b8e418408b9fc770ab31c4136f18dccbc7f5cfaef0515758f39c3efb3eceb0f
title: Configure Search Indexing and Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_configure_search_indexing_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_search_indexing_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73a05d8363c695a6a49b928e8d72da5da029fb5b8c9bbb247d605c10b73f8a25
description: Configure Product Discovery search index settings in Product Catalog Management (PCM) so that reps can search across authorized catalog and assortment products at order capture, and so that the search index stays current automatically.
release: "264"
---
# Configure Search Indexing and Product Discovery

Configure Product Discovery search index settings in Product Catalog Management (PCM) so that reps can search across authorized catalog and assortment products at order capture, and so that the search index stays current automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3368e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3368e76 ">To configure Product Discovery search indexing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3368e76 ">Customize Application AND Product Catalog Management</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Product Discovery, and then select **Product Discovery Settings**.
2. Under **Search Settings**, configure these settings.
    
    - Enable **Indexed Data for Product Listing and Search**. This setting lets sales reps perform fast keyword searches across indexed product fields and attributes.
    - Enable **Automatic Product Catalog Index Update**. Automatic index updates ensure that whenever an administrator creates or updates an Assortment, AssortmentProduct, or StoreAssortment record, the system automatically updates the search index in the background to keep product listings current.
3. (Optional) If you're enabling search settings for the first time, perform a full index rebuild to build the initial search cache across all active catalog and assortment products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note Assortment product search in Order Capture relies on Product Discovery search indexing. If reps can't find active assortment products using the free text search bar on the order entry grid, verify that **Use Indexed Data for Product Listing and Search** and **Automatic Product Catalog Index Update** are enabled in Product Discovery Settings.

For more information, see [Manage Your Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_products.htm&type=5&language=en_US).