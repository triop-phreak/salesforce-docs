---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6210f2a381d478969d888c4f988cf7589fa1a6659a6e110b302e2eee88c82500
title: Turn On Product Variants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_turn_on_product_variants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_turn_on_product_variants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b524542824d8116ee21ea3752c7539534aefa0b886cc810090471c7dae3043cd
description: Enable product variation to create and manage variant products in Product Catalog Management and make them available for product discovery.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Product Variants

Enable product variation to create and manage variant products in Product Catalog Management and make them available for product discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246984e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246984e62 ">To enable product variants:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246984e62 ">Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select Product Discovery Settings.
2. Turn on Product Variants.
    
    If Use Indexed Data for Product Listing and Search is enabled, toggling this setting requires reindexing of products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note After enabling Product Variants and creating variation products, do not disable this feature. Disabling it can cause errors and data inconsistencies.