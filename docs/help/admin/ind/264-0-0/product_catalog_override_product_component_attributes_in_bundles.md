---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 771636fdf4226fb8307208d4dd73012071266f52e96ff5a27442445b227c2b1c
title: Override Product Component Attributes in Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_override_product_component_attributes_in_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_override_product_component_attributes_in_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d0083d05fb7c4b88afd754d9a0325c337247bbfbb064c05d75478f9fe1d5cb
description: You can override the attributes of product components in the context of the product bundle.
products:
  - Revenue Cloud
release: "264"
---
# Override Product Component Attributes in Bundles

You can override the attributes of product components in the context of the product bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210541e59">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210541e59 ">To override component attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210541e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210541e59 ">To use the Structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210541e59 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

If products are sold separately, see [Configure Product Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_product_attributes.htm&release=264.0.0&type=5 "Products that are based on a product classification inherit all the attributes from the product classification. You can configure the inherited attributes to make them product-specific. You can override the configured and inherited attributes in the context of a product bundle."). Perform these steps if products are sold as part of a bundle.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_warning.png)

Warning When you override product attributes for a product that’s added multiple times in a bundle, you override the product attributes for every instance of the product throughout the bundle.

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click the bundled product.
3. Navigate to the Structure tab.
4. Click the product component tile.
5. In the right panel, navigate to the Attributes tab.
6. Click the action icon associated with the attribute, and select **Create Override.**
7. Edit the attribute as necessary and save your changes.
8. Save your changes.

You can create, edit, and delete product component attribute overrides.