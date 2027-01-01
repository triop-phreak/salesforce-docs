---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc8420395fc945eb18b308c1d8139e65113c088648aaabd41165af793a8a13c3
title: Edit Local Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_edit_local_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_edit_local_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 256e9ecaa954d3b318158804b541df723961a928bd1587435d47d16ad419f971
description: To define the default, minimum, and maximum quantity of a product that’s permissible in the product bundle, edit the local cardinality of the product component and the product classification component.
products:
  - Revenue Cloud
release: "264"
---
# Edit Local Cardinality

To define the default, minimum, and maximum quantity of a product that’s permissible in the product bundle, edit the local cardinality of the product component and the product classification component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127643e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127643e38 ">To edit the local cardinality:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127643e38 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127643e38 ">To use the structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127643e38 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the Product list view page, click the bundled product that contains the product component or product classification component whose cardinality you want to edit.
3. Navigate to the Structure tab.
4. Click the product tile for a product at the first level in the product hierarchy.
    
    The first product in the bundle hierarchy is the root product. The products, groups, and product classifications at the first level are the immediate child components of the root product. You can edit the cardinality of products, groups, and product classifications only at the first level. You can override the cardinality of products, groups, and product classifications only at the second level and beyond.
5. In the right pane, click ![The down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_down_arrow.png) next to More, and click **Cardinality**.
    
    ![Edit Cardinality for products and groups at the first level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_cardinality_edit_cardinality.png)
6. Click **Edit**.
7. Edit the local cardinality as necessary.
8. Save your changes.