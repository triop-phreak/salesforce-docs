---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04298849b0757b3e41f8553320a75b08e046bf2208b09e3f558f4312231f8329
title: Include or Exclude Picklist Values in Overridden Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_include_or_exclude_picklist_values_in_overridden_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_include_or_exclude_picklist_values_in_overridden_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84549988698a205b86e44015fe17f572245ab874c432e2b0316eae1b94867e29
description: Override product attributes to create the override in the context of a product bundle. To include or exclude specific picklist values for overridden product attributes of the data type picklist, use Include or Exclude Picklist Values. The included picklist values are available at run time while excluded picklist values are unavailable at run time.
products:
  - Revenue Cloud
release: "264"
---
# Include or Exclude Picklist Values in Overridden Product Attributes

Override product attributes to create the override in the context of a product bundle. To include or exclude specific picklist values for overridden product attributes of the data type picklist, use Include or Exclude Picklist Values. The included picklist values are available at run time while excluded picklist values are unavailable at run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146908e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146908e59 ">To include or exclude picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146908e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click a bundled product.
3. Go to the Structure tab.
4. Click the product component tile.
5. In the right panel, go to the Attributes tab.
6. Click ![The down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_action_icon.png) next to the overridden product attribute, and select **Include or Exclude Picklist Values**.
    
    This option is available for overridden product attributes of only the data type picklist.
7. In the Include or Exclude Picklist Values window, deselect values that you want to exclude, or select values that you want to include.
    
    All the picklist values are selected (included) by default.
    
    You can include or exclude only active picklist values that aren’t the default values for a product classification attribute or a product attribute.
8. Save your changes.