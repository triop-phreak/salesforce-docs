---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52c889516e8650627e6e3217be32e9ef9fc01ca34e2c596182b270aa63f193a1
title: Configure the Product Catalog Management Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_prodoct_catalog_management_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_prodoct_catalog_management_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f6b8e0d2d99ece410f432cf8c62bc1e784915971c3a157c0aa2e38365ce9133
description: Store frequently requested product details in a dedicated cache for faster retrieval. You can then access product details without reloading them from the source every time. When product details change, the system detects the updates and regenerates the cache. If a user requests information for a product that isn’t in the cache, the system fetches the information from the database and saves it to the cache for future requests.
products:
  - Revenue Cloud
release: "264"
---
# Configure the Product Catalog Management Cache

Store frequently requested product details in a dedicated cache for faster retrieval. You can then access product details without reloading them from the source every time. When product details change, the system detects the updates and regenerates the cache. If a user requests information for a product that isn’t in the cache, the system fetches the information from the database and saves it to the cache for future requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179011e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179011e61 ">To configure the product catalog management cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179011e61 ">Product Catalog Management Designer with the Product Catalog Management permission
              set</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- You have disabled Data Translation, see [Set Up Data Translation in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_data_translation_in_product_catalog_management.htm&release=264.0.0&type=5 "Enable data translation and add supported languages so you can translate PCM entities into multiple languages. After you enable data translation, you can configure which languages to support and make them available in Product Catalog Management (PCM). Translations appear at runtime only after you configure Index Settings and run a full reindex.")

1. From Setup, in the Quick Find box, enter Product Discovery, and then select **Product Discovery Settings**.
2. Enable product catalog management cache.
    
    When product details change, the system automatically detects the updates and recursively identifies all impacted products. It then invalidates their cache, ensuring subsequent requests retrieve the latest information and regenerate the cache automatically.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important If your changes impact a small number of products, rely on the automated cache to detect and regenerate those records. If you import or update products in bulk, or if your changes impact a large number of products, use **Refresh Existing Products** or **Cache All Products** instead. These options let you [manage cached product details](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_prodoct_catalog_management_cache.htm&release=264.0.0&type=5 "Store frequently requested product details in a dedicated caching layer to ensure faster retrieval. Manage the cached product details by either refreshing, updating, or clearing the cache.") manually so you see your changes immediately. The time to automatically regenerate the cache increases as the number of impacted products grows.

## Manage Product Details in the Cache

Store frequently requested product details in a dedicated caching layer to ensure faster retrieval. Manage the cached product details by either refreshing, updating, or clearing the cache.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179011e205">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179011e205 ">To manage product details in the cache:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179011e205 ">Product Catalog Management Designer</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Create a flow, and add Runtime\_industries\_epc\_ProductCatalogCacheRefresh batch job as an action element.
    
    For example, Create a Schedule-Triggered Flow. Add an Action element and edit the element to add **runtime\_industries\_epc\_\_ProductCatalogCacheRefresh** batch job.
    
    To manage the product details, click the action element to view the cache management options. Select **Clear Cache** to empty the cache, **Refresh Existing Products** to refresh current records, or **Cache All Products** to sync all products from the database, including new ones. Use these options to resolve data discrepancies or see the latest product changes.
3. Save and activate the flow.

To check the flow status, from Setup, in the Quick Find box, find and select **Monitor Workflow Services**. For more information, see [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&type=5&language=en_US)

When a user requests information for a specific product, the system first checks the cache. If the details are found there, they are retrieved instantly. If not, the system fetches the information from the database and saves it to the cache, ensuring the data loads much faster for future requests.