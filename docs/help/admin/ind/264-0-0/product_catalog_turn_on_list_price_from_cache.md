---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ab57485c4074db4c5e2f49419ddb1025e33f18c93b069cadb302b12801ac8cd
title: Turn On List Price from Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_turn_on_list_price_from_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_turn_on_list_price_from_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37a3c23f3943bbce2a45a93997b757f79628178bfabf603c883aebb798223e4f
description: To retrieve product details faster, cache list prices from price book entries with the product details.
products:
  - Revenue Cloud
release: "264"
---
# Turn On List Price from Cache

To retrieve product details faster, cache list prices from price book entries with the product details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189547e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189547e61 ">To turn on List Price from Cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189547e61 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

Before you begin:

Turn on the Product Catalog Management Cache and refresh the cache. See [Configure the Product Catalog Management Cache](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_prodoct_catalog_management_cache.htm&release=264.0.0&type=5 "Store frequently requested product details in a dedicated cache for faster retrieval. You can then access product details without reloading them from the source every time. When product details change, the system detects the updates and regenerates the cache. If a user requests information for a product that isn’t in the cache, the system fetches the information from the database and saves it to the cache for future requests.").

1. From Setup, in the Quick Find box, enter Product Discovery, and then select **Product Discovery Settings**.
2. Turn on **List Price from Cache**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note
    
    If you turn on Multi-Currency with List Price from Cache setting turned on, then refresh the cache after enabling Multi-Currency.