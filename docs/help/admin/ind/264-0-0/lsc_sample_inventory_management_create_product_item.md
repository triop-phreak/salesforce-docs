---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8e5a69c9d165e7e624dd81de3b372be4aa58d0f56a3376b577d49c3134291cd
title: Create Product Items for Sample Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_product_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_product_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2177e1fbb6081ee822f0c31649bae481653295a8fe5f76837314aa7967aff929
description: Product items help establish a one-to-one relationship between a product and a location. When the location is designated as an inventory location, product items represent the total quantity of a product assigned to a user as inventory.
products:
  - Life Sciences
release: "264"
---
# Create Product Items for Sample Inventory

Product items help establish a one-to-one relationship between a product and a location. When the location is designated as an inventory location, product items represent the total quantity of a product assigned to a user as inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d261618e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261618e68 ">To create product items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261618e68 ">Life Sciences Commercial Admin permission set </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note For Sample Inventory Management processes to work as intended, you must create only one Product Item record for a combination of a location and a product. To avoid inadvertently creating duplicate product items for a combination of a location and a product, we recommend not adding serial numbers to product items, especially when you import records from an external system.

1. From the App Launcher, go to the Product record that you want to add a production batch.
2. In the Product Item section, click **New**.
3. Select the location that’s associated with the user.
4. For Quantity On Hand, enter 0.
    
    The quantity on hand is automatically updated based on the product batch items that the product item is related to. You can change the product quantity assigned to the user by updating the Quantity On Hand field.
5. For Quantity Unit of Measure, select **Each**.
6. Save your changes.