---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f2861a6f98618cddc16d1326e4d6cda79c9913dc5840308e318c8a5fcb7f706
title: Reorder Attribute Categories and Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_reorder_attribute_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_reorder_attribute_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbb5bacfd6de5a719351103157839919077222c7ee44f77d9dcbd3ef68b7dd27
description: Control the order in which attribute categories and attributes appear when reps configure products. Organize attributes into a logical sequence that matches your business process instead of relying on alphabetical order.
products:
  - Revenue Cloud
release: "264"
---
# Reorder Attribute Categories and Attributes

Control the order in which attribute categories and attributes appear when reps configure products. Organize attributes into a logical sequence that matches your business process instead of relying on alphabetical order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153841e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153841e59 ">To reorder attributes or attribute categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153841e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

Attribute categories and their attributes appear to reps in the order that you set. Reorder them to match your business process rather than relying on the default alphabetical order.

1. From the Product Catalog Management app's home page, click **Product Classifications** or **Products**.
2. From the list view, select the product classification or product that you want to reorder attributes for.
3. Go to the Attributes tab.
4. Click the **Quick Action** menu, and then select **Reorder Attribute Categories**.
5. In the Reorder Attribute Categories window, drag a row to rearrange attribute categories by using its drag handle. The other categories renumber automatically.
    
    ![The Reorder Attribute Categories window listing categories with their sequence, name, code, and drag handles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_reorder_attribute_categories.png)
    
    If a product classification or product has only one attribute category, you can't reorder that category.
    
    All attributes within a category must use the same category sequence across every record in the classification hierarchy, and that sequence must match on the associated product record.
6. Click **Next** to proceed to attribute-level sequencing.
7. In the Reorder Attributes window, drag a row to your preferred position by using its drag handle. The other attributes renumber automatically. Expand categories to manage attributes independently and reorder uncategorized attributes the same way.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If a category has only one attribute, you can't rearrange it independently. Reordering an inherited attribute turns it into an override attribute. If you later delete that override attribute, make sure that its original inherited sequence doesn't conflict with the display order of any other attribute. Uncategorized attributes appear in the Uncategorized section. Because they lack a category sequence, reorder them individually.
8. Save your changes. If you assign a new attribute to a product classification, refresh your browser before you reorder attributes again.