---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90a887aa5cc11241070c25652e8f43ad8f49ea0ecfc0e6e33e8af2571bfa2ba1
title: Create a Product Subclassification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_product_subclassification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_subclassification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7705b9fd06360ec8ecc620238354be845a4d6ab15c228155313721724b6ddb5f
description: Create and manage product classification hierarchies up to three levels deep to enhance the product catalog’s structure. Subclassifications automatically inherit attributes from their parent, simplifying attribute management and reducing redundant work.
products:
  - Revenue Cloud
release: "264"
---
# Create a Product Subclassification

Create and manage product classification hierarchies up to three levels deep to enhance the product catalog’s structure. Subclassifications automatically inherit attributes from their parent, simplifying attribute management and reducing redundant work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109182e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109182e61 ">To create a product subclassification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109182e61 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Product Classifications**.
2. From the Product Classifications list, select the product classification to which you want to add a subclassification.
3. Click the **Subclassification** tab, and then click **New**.
4. In the New Product Classification page, enter the product classification name, code, and status.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can change the status of a draft product classification to active, however you can change the status of an active product classification only to inactive.
5. Save your changes.

After you create a product specification, you can assign attributes to it. See [Assign Attributes to a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_a_product_classification.htm&release=264.0.0&type=5 "After you create a Product Classification, assign attributes to it. You can assign individual attributes to a product classification or a collection of attributes through attribute categories.").