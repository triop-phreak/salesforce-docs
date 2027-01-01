---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44a2d6f502cb4d3b5ef7b15eab058e3bc5494cb65ca28c562992e744f347915c
title: Rebuild a Product Index Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_rebuild_the_product_index_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_rebuild_the_product_index_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56026756e4ba9a97ea14ecee65e376f52712c95ab3a969c84150552f37e29fbd
description: Keep your product index current when catalog changes affect it by turning on automatic rebuilds. The automatic rebuild runs a partial rebuild when product data changes and does a full rebuild when you change search options or when many changes accumulate.
products:
  - Revenue Cloud
release: "264"
---
# Rebuild a Product Index Automatically

Keep your product index current when catalog changes affect it by turning on automatic rebuilds. The automatic rebuild runs a partial rebuild when product data changes and does a full rebuild when you change search options or when many changes accumulate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252540e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252540e62 ">To turn on automatic index rebuilds:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252540e62 ">
              <p>
                <span>Manage Product Index and Search</span>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">
                <span>View Product Catalog</span>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Before you turn on automatic rebuilds, build your product index at least one time. See [Build the Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_the_product_catalog.htm&release=264.0.0&type=5 "Rebuild the index every time you add or remove products, change product information, or change search options so that the data accessible to run-time systems is up to date. When the rebuilding is in progress, Product Catalog Management continues to use the existing index. Product Catalog Management uses the updated index only after the index rebuild process is complete.").

1. From the Product Catalog Management app’s home page, click **Index and Search Configuration**.
2. On the Indexes tab, in the Index Summary section, turn on **Rebuild Automatically**.
    
    Turning off Rebuild Automatically doesn’t affect your index.

After you turn on automatic rebuilds, manual rebuilds always take priority. If you start a manual rebuild while an automatic rebuild is running, the manual rebuild cancels the automatic rebuild and runs instead. If an automatic rebuild is scheduled to start while a manual rebuild is running, the automatic rebuild doesn’t start.

If an automatic rebuild fails, Product Catalog Management retries it every 24 hours. After seven consecutive failed attempts, automatic rebuilds pause for that catalog. A retry is always a full rebuild, even if the original rebuild was a partial rebuild.

To resume automatic rebuilds, resolve the underlying issue, and then run a manual rebuild from Index and Search Configuration.

Automatic rebuilds are listed in Rebuild History under the username Automated Update.

#### See Also

- [Manage Your Product Index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_products.htm&release=264.0.0&type=5 "To utilize product search and discoverability, you must maintain an accurate index of the product fields and attributes in your product catalog.")