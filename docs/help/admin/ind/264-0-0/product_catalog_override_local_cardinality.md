---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78bc3c43d4ddf9d3f53a28e32bc5d897b9da81b3f65d4c67d3fc68a9ecfb4da9
title: Override Local Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_override_local_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_override_local_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8b4799372f91b2b98f37239715a8130253117f78059c08f3e7e2ffcb00376e4
description: You can override the cardinality of product components and product classification components that are at the second level and beyond in the product hierarchy. When you override the local cardinality, you update the product component or product classification component cardinality while maintaining a record of the original local cardinality. You can revert to the original cardinality by restoring the default cardinality.
products:
  - Revenue Cloud
release: "264"
---
# Override Local Cardinality

You can override the cardinality of product components and product classification components that are at the second level and beyond in the product hierarchy. When you override the local cardinality, you update the product component or product classification component cardinality while maintaining a record of the original local cardinality. You can revert to the original cardinality by restoring the default cardinality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216551e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216551e38 ">To override cardinality:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216551e38 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216551e38 ">To use the structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216551e38 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Overriding the cardinality overrides the cardinality for the product component or product classification component in the context of the root product bundle. The cardinality of the product component or product classification component remains the same in the context of other product bundles.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_warning.png)

Warning Overriding the local cardinality for a product that’s been added multiple times in a bundle, overrides the local cardinality for every instance of the product throughout the bundle.

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the Product list view page, click the bundled product that contains the product component or product classification component whose cardinality you want to override.
3. Navigate to the Structure tab.
4. To override the product cardinality, click the product tile for a product at the second level in the product hierarchy. To override the product classification cardinality, click the product classification tile under a group at the second level in the product hierarchy
    
    The first product in the bundle hierarchy is the root product. The products, groups, and product classifications at the first level are the immediate child components of the root product. You can edit the cardinality of products, groups, and product classifications only at the first level. You can override the cardinality of products, groups, and product classifications only at the second level and beyond.
5. In the right pane, click ![The down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_down_arrow.png) next to More, and click **Cardinality**.
    
    ![Override cardinality for products and groups at the second level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_override_cardinality.png)
6. Click **Override**.
    
    Overriding the cardinality overrides the cardinality for the product component or product classification component in the context of the product bundle. The original product component or product classification component cardinality is retained and can be reverted to if necessary.
7. Override the cardinality as necessary.
    
    This example illustrates the local and updated cardinality for the product Teak Wood Beds with Storage at the second level. The local cardinality was minimum quantity 1, maximum quantity 2, and default quantity 1. The updated cardinality is minimum quantity 1, maximum quantity 4, and the default quantity 2.
    
    ![The local and updated product cardinality for a product at the second level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_local_cardinality_override_example.png)
8. Save your changes.
    
    The overridden cardinality appears in the right pane. You can edit the overridden cardinality as necessary.

If you want to revert to the original product component or product classification component cardinality, click **Restore Default Cardinality**. Restoring the default cardinality deletes the overridden cardinality and restores the original product component or product classification component cardinality.