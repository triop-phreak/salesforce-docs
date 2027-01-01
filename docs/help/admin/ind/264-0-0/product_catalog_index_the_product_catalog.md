---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae01b598e142645c81c5d2adf135dab3612ff73bbe973cbb0aa43ed60cc55c69
title: Build the Product Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_index_the_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_the_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85371e374f7ccf751ce1d10a8515eb635ac0bf0b1674ee786e2922d820ff79c9
description: Rebuild the index every time you add or remove products, change product information, or change search options so that the data accessible to run-time systems is up to date. When the rebuilding is in progress, Product Catalog Management continues to use the existing index. Product Catalog Management uses the updated index only after the index rebuild process is complete.
products:
  - Revenue Cloud
release: "264"
---
# Build the Product Index

Rebuild the index every time you add or remove products, change product information, or change search options so that the data accessible to run-time systems is up to date. When the rebuilding is in progress, Product Catalog Management continues to use the existing index. Product Catalog Management uses the updated index only after the index rebuild process is complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155996e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155996e62 ">To build and rebuild indexes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155996e62 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the index rebuild fails, Product Catalog Management continues to use the active index.

1. From the Product Catalog Management app’s home page, click **Index and Search Configuration**.
    
    To index the product catalog for the first time, click **Create Full Index**.
2. To rebuild the index after a change to product data or search configuration, click **Rebuild Index**.![Rebuild Index button on the Index Summary page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_rebuild_index.png)
3. Select index rebuilding option, and click **Rebuild**.
    
    Each time you rebuild the full or partial index, a new log entry is added to the Rebuild History section, enabling the user to track the rebuild activity. The Build Status will show In Progress for the duration of the rebuild operation. Once the index operation is successful, click the Refresh icon to view the modifications in the Rebuild History section. You can view the Activation Status in the Index Summary section.![Rebuild History and Activation Status on the Index Summary page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_index_summary.png)
    
    Starting a partial or full index rebuild cancels any rebuilds that are in progress and initiates a new index rebuild.

#### See Also

- [Product Catalog Index Errors and Troubleshooting](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_troubleshooting.htm&release=264.0.0&type=5 "Updating the index can, at times, cause errors in products or even index failures. On the Indexes page of the Index and Search Configuration tile, review the different error scenarios and the corresponding actions you can take when updating the index.")