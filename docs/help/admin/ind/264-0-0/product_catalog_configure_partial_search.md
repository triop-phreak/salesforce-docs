---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 115821f5c1371ea689552a015b1180b680b1fbe272c867b41ad44305909546fa
title: Configure Partial Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_partial_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_partial_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80431e9e36e5736e7955d05062c23cc3afe772dd885f77eda4c34c10c9b5d2d7
description: Find products more efficiently by searching with partial product codes or product SKUs.
products:
  - Revenue Cloud
release: "264"
---
# Configure Partial Search

Find products more efficiently by searching with partial product codes or product SKUs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207821e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207821e59 ">To edit a product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207821e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app's home page, click **Index and Search Configuration**.
2. Click the **Index Settings** tab.
3. In the Search section, turn on Partial Search.
4. Save your changes.
5. Rebuild the index to apply these changes.
    1. Click the **Indexes** tab, and then click **Rebuild Index**.
    2. Select **Full Index Rebuild**, and then click **Rebuild**.