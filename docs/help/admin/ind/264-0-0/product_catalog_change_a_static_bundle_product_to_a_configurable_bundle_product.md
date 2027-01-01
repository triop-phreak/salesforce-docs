---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8a7922df0f66d36d13ca7fc062b2e40e7398bca5aa708393c9367c2bb921f90
title: Change a Static Bundle Product To a Configurable Bundle Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_change_a_static_bundle_product_to_a_configurable_bundle_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_change_a_static_bundle_product_to_a_configurable_bundle_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b813cb62095bb2ec5e7284a60c51a93d206f4c83cb7652123bd8807fdd937838
description: You can change a static product bundle to a configurable product bundle when you want to configure the bundle during run time. Configurable product bundles have products under a group. Additionally, the parent product is always configurable in the run time.
products:
  - Revenue Cloud
release: "264"
---
# Change a Static Bundle Product To a Configurable Bundle Product

You can change a static product bundle to a configurable product bundle when you want to configure the bundle during run time. Configurable product bundles have products under a group. Additionally, the parent product is always configurable in the run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137740e54">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137740e54 ">To convert static bundle to a configurable bundle:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137740e54 "><span>Manage Product Catalog</span></td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137740e54 ">To use the Structure tab:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137740e54 "><span>ARC Access permission set</span></td>
          </tr>
        </tbody>
      </table>

To change a static bundle product to a configurable bundle product, these requirements must be met:

- All child product components are present under groups and not directly under the root product.
- Configure During Sale for the root product is set to Allowed.

1. From the Product listing page, click the root static bundle product.
2. Navigate to the Structure tab for this product.
3. Ensure that all products are under a product group and not directly under the root static product.
    1. From the Structure tab, add a Product Group component under the root bundle product.
    2. Click every product that is directly under the root product.
    3. In the right panel, click **Edit Relationship.**
    4. On the Edit PRC page, in the Group field, select the newly created product group or another group to which this product can be added.
    5. Save the changes.
    6. Perform these steps for all the products that are directly under the root product and not under a group.
    7. Refresh the Structure tab.
4. Ensure that all products are now under groups.
5. Finally, edit the root product bundle.
6. Change the value of Configure During Sale to Allowed.
7. Save your changes.