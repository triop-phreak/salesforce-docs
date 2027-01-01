---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36622ebbf540d85b0aad06bd6c8e4d8becd1e373360528a4e53bb577e1ebbc86
title: Include or Exclude Picklist Values in a Product Classification Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_include_or_exclude_picklist_values_in_a_product_classification_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_include_or_exclude_picklist_values_in_a_product_classification_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 506e38d01b6efb1405afe07d0406b599a8c27108823eba372cf4c8d64aaabd8d
description: For product classification attributes of the data type picklist, all the picklist values are included by default. To exclude specific picklist values and ensure they’re unavailable to products at run time, use Include or Exclude Picklist Values. Use the same functionality to include picklist values when your requirements change.
products:
  - Revenue Cloud
release: "264"
---
# Include or Exclude Picklist Values in a Product Classification Attribute

For product classification attributes of the data type picklist, all the picklist values are included by default. To exclude specific picklist values and ensure they’re unavailable to products at run time, use Include or Exclude Picklist Values. Use the same functionality to include picklist values when your requirements change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115652e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115652e62 ">To include or exclude picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115652e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Product Classifications**.
2. On the Product Classifications list view page, click a product classification.
3. Go to the Attributes tab.
4. To include or exclude picklists from an attribute, click ![The down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_action_icon.png) next to the attribute, and then select **Include or Exclude Picklist Values**.
    
    This option is available for attributes of only the data type picklist.
5. In the Include or Exclude Picklist Values window, deselect values that you want to exclude, or select values that you want to include.
    
    All the picklist values are selected (included) by default.
    
    You can include or exclude only active picklist values that aren’t the default values for a product classification attribute or a product attribute.
6. Save your changes.