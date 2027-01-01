---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbab4175479bc29510ce8e3e2d5d8bfaf8b510818f762bdc14e7016be1893b34
title: Include or Exclude Picklist Values in a Product Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_include_or_exclude_picklist_values_in_a_product_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_include_or_exclude_picklist_values_in_a_product_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 140d9eab1539510b9984f72b0721ee85e3e9df9e0a7fdc9067cad4191500d189
description: A product that’s based on a product classification, inherits all the product classification attributes including any included or excluded picklist values. To include or exclude specific picklist values for product attributes of the data type picklist, use Include or Exclude Picklist Values. The included picklist values are available at run time while excluded picklist values are unavailable at run time.
products:
  - Revenue Cloud
release: "264"
---
# Include or Exclude Picklist Values in a Product Attribute

A product that’s based on a product classification, inherits all the product classification attributes including any included or excluded picklist values. To include or exclude specific picklist values for product attributes of the data type picklist, use Include or Exclude Picklist Values. The included picklist values are available at run time while excluded picklist values are unavailable at run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174593e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174593e62 ">To include or exclude picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174593e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Products.**
2. On the Products list view page, click a product.
3. Go to the Attributes tab.
4. In the Overridden Inherited Attributes section, click ![The down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_action_icon.png) next to the attribute, and select **Include or Exclude Picklist Values**.
    
    This option is available for configured product attributes of only the data type picklist.
5. In the Include or Exclude Picklist Values window, deselect values that you want to exclude, or select values that you want to include.
    
    All the picklist values are selected (included) by default.
    
    You can include or exclude only active picklist values that aren’t the default values for a product classification attribute or a product attribute.
6. Save your changes.