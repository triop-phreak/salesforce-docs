---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6790cf5a7b6b263c36270f4b0bb9a133df6cbfb1f473aee025ace1de42271e4
title: Override Group Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_override_group_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_override_group_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 611d7fe09f92df4b8acc350437bd6323921e73518cd705fbf864cd215d6657a8
description: You can override the group cardinality of groups that are at the second level and beyond in the product hierarchy. When you override the group cardinality, you update the group cardinality while maintaining a record of the original group cardinality. You can revert to the original cardinality by restoring the default cardinality.
products:
  - Revenue Cloud
release: "264"
---
# Override Group Cardinality

You can override the group cardinality of groups that are at the second level and beyond in the product hierarchy. When you override the group cardinality, you update the group cardinality while maintaining a record of the original group cardinality. You can revert to the original cardinality by restoring the default cardinality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110305e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110305e38 ">To override group cardinality:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110305e38 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110305e38 ">To use the structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110305e38 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Overriding the cardinality overrides the cardinality for the group in the context of the root product bundle. The cardinality of the group remains the same in the context of other product bundles.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_warning.png)

Warning Overriding the group cardinality for a group that’s been added multiple times in a bundle, overrides the group cardinality for every instance of the group throughout the bundle. Groups are added multiple times when the product above the group in the hierarchy is added multiple times.

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the Product list view page click the bundled product that contains the group whose cardinality you want to override.
3. Navigate to the Structure tab.
4. Click the group tile for the group at the second level in the product hierarchy.
    
    The first product in the bundle hierarchy is the root product. The products, groups, and product classifications at the first level are the immediate child components of the root product. You can edit the cardinality of products, groups, and product classifications only at the first level. You can override the cardinality of products, groups, and product classifications only at the second level and beyond.
5. In the right pane, navigate to the Cardinality tab.
6. Click **Override**.
    
    Overriding the cardinality overrides the cardinality for the group in the context of the product bundle. The original group cardinality is retained and can be reverted to if necessary.
7. Override the cardinality as necessary.
    
    This example illustrates the original and updated group cardinality values for the group Wooden Beds at the second level. The original group cardinality was minimum 1 component and maximum 2 components. The updated group cardinality is minimum 0 components and maximum 2 components.
    
    ![The original and overriden group cardinality values for a group at the second level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_group_cardinality_override_example.png)
8. Save your changes
    
    The overridden cardinality appears in the right pane. You can edit the overridden cardinality as necessary.

If you want to revert to the original group cardinality, click **Restore Default Cardinality**. Restoring the default cardinality deletes the overridden cardinality and restores the original group cardinality.