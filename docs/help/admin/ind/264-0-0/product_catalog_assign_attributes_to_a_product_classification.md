---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cf859756fdd97737b48073fd458b7df5c730a6899fb5d9d82a4133a72123162
title: Assign Attributes to a Product Classification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_assign_attributes_to_a_product_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_a_product_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4349d332c450188a178b27f09e3461ba97e5df3b9b32e991aa3170071e4ac0f8
description: After you create a Product Classification, assign attributes to it. You can assign individual attributes to a product classification or a collection of attributes through attribute categories.
products:
  - Revenue Cloud
release: "264"
---
# Assign Attributes to a Product Classification

After you create a Product Classification, assign attributes to it. You can assign individual attributes to a product classification or a collection of attributes through attribute categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24532e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24532e59 ">To assign attributes to a product classification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24532e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

Here’s an example. Consider a product classification called “Beds Classification”. There’s an attribute category called “Bed” that has attributes such as material, finish, size, and model name. There’s another attribute category called “General” that has attributes such as Warranty in Months, and Country of Origin. The attributes Availability and Net Quantity don’t belong to any attribute category.

![Individual and categorized attributes assigned to a product classification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_attribute_assignment_to_classification.png)

You can assign attributes that belong to the attribute categories “Bed” and “General” to the product classification “Beds Classification”. You can also assign individual attributes “Net Quantity” and “Availability” to the product classification. The product classification “Beds Classification” now has all of these attributes.

To assign attributes, follow these instructions:

1. From the Product Catalog Management app’s home page, click **Product Classifications**.
2. On the Product Classifications list view page, click the product classification to which you want to assign attributes.
3. Navigate to the Attributes tab.
4. In the Attributes section, click **Assign**.
5. To assign a collection of attributes to the product classification, select **Assign Attributes by category**. To assign individual attributes to the product classification, select **Assign individual attributes**.
6. Click **Next**.
7. If you selected Assign Attributes by category, then select one or more attribute categories, and click **Assign**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can assign only the active attributes of an attribute category to product classifications.
8. If you selected Assign individual attributes, then select one or more attributes from the Categorized and Uncategorized tabs and click **Assign**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can assign only active attributes to product classifications.

You can unassign attributes from a product classification. If you unassign an attribute from a product classification, the status of the attribute changes to “Inactive”.

To delete an attribute assigned to a product classification, click ![The action icon next to an attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_action_icon.png) next to the attribute, and click **Delete**.

To activate an inactive product classification attribute, click **Edit**, and change the status to Active.

You can preview a product classification to see how it will look and function for your users, if you have the Product Configuration User permission set license.

- **[Considerations While Assigning Attributes to Product Classifications](https://help.salesforce.com/s/articleView?id=ind.product_catalog_considerations_while_assigning_attributes_to_product_classifications.htm&release=264.0.0&type=5)**  
    Here are a few scenarios you can run into when assigning attributes to product classifications.