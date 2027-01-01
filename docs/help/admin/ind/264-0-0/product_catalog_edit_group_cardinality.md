---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff51fb0647a0f971e01af87644eeb9e82e85020eff5401424a08205fc87f267
title: Edit Group Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_edit_group_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_edit_group_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8124a44f548f9550a5840a5448034760b01a75bcf42f14855869c870fc8bf5be
description: Edit group cardinality to change the minimum and maximum number of distinct components in the group that users can add to the run-time cart.
products:
  - Revenue Cloud
release: "264"
---
# Edit Group Cardinality

Edit group cardinality to change the minimum and maximum number of distinct components in the group that users can add to the run-time cart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232232e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232232e38 ">To edit cardinality:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232232e38 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232232e38 ">To use the structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232232e38 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click the bundled product.
3. Navigate to the Structure tab.
4. To edit group cardinality, perform these steps:
    
    The first product in the bundle hierarchy is the root product. The products, groups, and product classifications at the first level are the immediate child components of the root product. You can edit the cardinality of products, groups, and product classifications only at the first level. You can override the cardinality of products, groups, and product classifications only at the second level and beyond.
    
    1. Click a group tile at the first level in the product hierarchy. The right panel shows the group details and cardinality.
    2. Navigate to the Cardinality tab.
    3. Edit the minimum and maximum number of components as necessary.
    4. Save your changes.