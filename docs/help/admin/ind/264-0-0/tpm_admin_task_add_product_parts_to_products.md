---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66335834014663a4f2fa0f8f35aa194b265477e118eb75177c64037b0aca1946
title: Create a Bill of Material
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_add_product_parts_to_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_add_product_parts_to_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c7458a5f10994ce8cf765ab6f7c4aee97e77e674addaa345c86790aa505a031
description: Bundle products that are sold or stored together into a bill of material by adding a parent product's component parts, their quantities, and validity dates.
products:
  - Consumer Goods
release: "264"
---
# Create a Bill of Material

Bundle products that are sold or stored together into a bill of material by adding a parent product's component parts, their quantities, and validity dates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38177e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38177e66 ">To create a BOM:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38177e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

For example, for a back-to-school promotion, you can bundle a backpack, a pencil box, and a water bottle.

Create a product (for example, back-to-school kit), and then add the product parts.

1. From the App Launcher, find and select **Products**, and then select a product.
2. From the Product Parts related list, click **New**.
3. For the BOM header, select a parent product that isn't a child product of any other BOM.
    
    The parent product level must be Product. You can’t change this field after the association is created.
4. For the BOM component, select a child product that has the same sales organization as the parent product.
    
    The child product level must be Product and can’t be a parent in any other BOM. A parent product can contain multiple child products. You can’t change this field after the association is created.
5. Enter the quantity of the child product that’s included in the parent product.
    
    You can’t change this field after the associated is created.
6. Select the validity dates.
7. Save your changes.
    
    Keep these limits in mind when you create a BOM.
    
    - A promotion can't include more than 350 BOM headers.
    - A promotion can't exceed 2,000 BOM components across all its BOMs.