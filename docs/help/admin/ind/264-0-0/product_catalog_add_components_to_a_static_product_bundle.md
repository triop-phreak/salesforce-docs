---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ee5ef33f801fde42dc91a72ebf306c392410cf0566ee5f8eea7604ae87f44a
title: Add Components to a Static Product Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_add_components_to_a_static_product_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_add_components_to_a_static_product_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56b9f89e1ec05b25efea2f591df2d4f4d89f5c892581bd38a653f7df8e8279fd
description: Static products are non-configurable at run time. That means you can’t add or remove child products, alter product quantities, or configure product attributes at run time. You can add product and product group components to a static product bundle. Product Group components are optional.
products:
  - Revenue Cloud
release: "264"
---
# Add Components to a Static Product Bundle

Static products are non-configurable at run time. That means you can’t add or remove child products, alter product quantities, or configure product attributes at run time. You can add product and product group components to a static product bundle. Product Group components are optional.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34218e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34218e59 ">To create bundled products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34218e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34218e59 ">To use the Structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34218e59 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When you add a product under a new static bundle, ensure that you select **None** under the parent product selling model. Additionally, don’t select any component selling model.

- You can optionally add Product Group (1) components to the static bundle hierarchy.
    
    ![Possible components of a static bundle with Group highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_static_bundle_components.png)
- If you delete a group, all components under the group, such as products and product classifications, are deleted.
- Add only static simple products or static bundled products as child components of static bundled products. You can’t add configurable simple products or configurable bundle products as child components of static bundled products.
- When you add child components to a static product bundle, make sure that the field Include component by default is selected on the child components. Also ensure that the field Allow Quantity Changes isn’t selected on the child components.
    
    ![The include component by default and Allow quantity changes fields in the specify component details window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_static_bundle_children.png)
- If your static simple product is based on a product classification, then all attributes for all components in the static bundle must have default values.
- When adding a child component with a defined unit of measure to a static product bundle, the Quantity, Min Quantity, and Max Quantity fields automatically inherit the scaling and rounding method of the child component.

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click the static bundle product.
3. Navigate to the Structure tab.
4. Click the plus icon under the root product, and select **Product** or **Product Group**. Product groups are optional in a static bundle hierarchy.
    
    ![Add product or group components to a static bundle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_add_components_to_static_bundle.png)
5. To add a group, specify these details:
    1. Enter a group name and description.
        
        If you’re adding this group directly under the root product, the parent group field is blank. If this group is a nested group, then the parent group is the group under which you’re adding this group.
    2. Enter the minimum and maximum number of product components that users can select in runtime.
    3. Save your changes.
6. To add a product, specify these details:
    1. Select **None** under parent product selling model, and click **Next**.
        
        ![The parent selling model is none under Product Selling Model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_selling_model_none_static_bundle.png)
    2. Select one or more static simple or static bundle products, and click **Next**.
    3. If necessary, change the default product quantity.
        
        Don’t select any component selling model.
        
        If you’re adding the product under the root product, leave the Group field blank. If you’re adding the product under a group, the Group field contains the group name.
    4. To make the component a required component in the bundle, select **Require this component**.
        
        If a component is required, the Structure tab shows a solid line between the parent component and child component. If the component is optional, the Structure tab shows a dotted line between the parent component and the child component.
    5. Ensure that **Include component by default** is selected.
        
        It’s mandatory to include the product component in the static bundle by default.
    6. Ensure that **Allow quantity changes** is deselected.
        
        When Allow Quantity Changes is deselected, you can’t enter a minimum and maximum quantity.
    7. If the price of the bundled product includes the price of this product component, select **Price Includes component**. In this case, ensure that you deselect **Allow quantity changes**.
    8. Save your changes.