---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d862a3231f5501f8631a394897432632eb5c8c7923bdf3d3f6f7f40cad4ac2e4
title: Change a Configurable Bundle Product to a Static Bundle Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_change_a_configurable_bundle_product_to_a_static_bundle_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_change_a_configurable_bundle_product_to_a_static_bundle_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f3e01cbf2318141270070d138571d19ed543903d65fede88ce3c9cd42f2803b
description: You can change a configurable bundle product to a static product bundle when you don’t want to configure the bundle during run time. You can't configure products in a static product bundle during run time. Every bundle component is present in the bundle by default and can’t be removed. You can’t change the child component quantity in the run time. Every attribute of every product component has a default value.
products:
  - Revenue Cloud
release: "264"
---
# Change a Configurable Bundle Product to a Static Bundle Product

You can change a configurable bundle product to a static product bundle when you don’t want to configure the bundle during run time. You can't configure products in a static product bundle during run time. Every bundle component is present in the bundle by default and can’t be removed. You can’t change the child component quantity in the run time. Every attribute of every product component has a default value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229377e54">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229377e54 ">To convert bundled products from configurable to static:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229377e54 "><span>Manage Product Catalog</span></td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229377e54 ">To use the Structure tab:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229377e54 "><span>ARC Access permission set</span></td>
          </tr>
        </tbody>
      </table>

To change a configurable bundle product to a static bundle product, these requirements must be met:

- All root and child product attributes have default values.
- Configure During Sale for the root product and every child product is set to Not Allowed or None.
- Include component by default is selected for every child product.
- Allow Quantity Changes is deselected for every child product component.
- Product classification components must not exist in the configurable product bundle.

1. From the Product listing page, click the root configurable bundle product.
2. Navigate to the Attributes tab for this product.
3. Ensure that every inherited and configured attribute for all product components in the bundle has a default value.
    1. From the Inherited Attributes section, configure every attribute, and enter a default value for attributes that don’t have one.
    2. Save your changes.
    3. From the Overridden Inherited Attributes related list, edit every attribute, and enter a default value for attributes that don’t have one.
    4. Save your changes.
    5. Perform these steps for all product components in this configurable bundle.
4. Navigate to the Structure tab for the root configurable bundle product.
5. Ensure that every child product component is static.
    1. Click the name of every product child component.
    2. From the Product page, edit the product.
    3. Change the value of the ConfigureDuringSale field to Not Allowed or None.
    4. Save your changes.
    5. Set the ConfigureDuringSale field of every child product of this product component to Not Allowed or None. You can access the child components of this product component from its Structure tab.
6. Ensure that there are no product classification components in the bundle hierarchy.
    1. Click the Product Classification component tile.
    2. Click **Delete**. ![Delete a product classification component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_delete_product_classification.png)
7. Perform these steps for every product component in the bundle:
    1. Navigate to the Structure tab of the root configurable product.
    2. Click every product component tile.
    3. In the right panel, navigate to the Cardinality tab.
    4. Select **Include component by default**.
    5. Deselect **Allow Quantity Changes**.
    6. Save your changes.
8. Finally, edit the root product bundle.
9. To change the root product to type static, change the value of Configure During Sale to Not Allowed or None.
10. Save your changes.

After you convert the configurable product bundle to a static product bundle, click **Validate Product Definition** to determine if the static bundle has any product components without default attribute values. If the validation results return such attributes, assign a default value to each of them and validate the product definition again.