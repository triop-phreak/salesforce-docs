---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d21376e6dfc920914d901a9820247b103dc113571f1b1f3b334d5c9d7d2cb49
title: Create Product Batch Items for Sample Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_product_batch_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_product_batch_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc710e444c12dc2daa8afdee89019d89f784c13cf1f7d94036f0bdd4fcdb4350
description: A product batch item establishes the relationship between the Product, Life Science Marketable Product, Production Batch, Product Batch Item, Location, and User records. It captures information about the product items allocated to a sales rep, organized by the batches that the products belong to. A product batch item record helps maintain compliance by keeping a sales rep within the defined disbursement limits. The allotted quantity is updated whenever the sales rep executes an inventory operation.
products:
  - Life Sciences
release: "264"
---
# Create Product Batch Items for Sample Inventory

A product batch item establishes the relationship between the Product, Life Science Marketable Product, Production Batch, Product Batch Item, Location, and User records. It captures information about the product items allocated to a sales rep, organized by the batches that the products belong to. A product batch item record helps maintain compliance by keeping a sales rep within the defined disbursement limits. The allotted quantity is updated whenever the sales rep executes an inventory operation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131563e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131563e68 ">To create product batch items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131563e68 ">Life Sciences Commercial Admin permission set </td>

          </tr>
        </tbody>
      </table>

The Production Batch Item related list must be added to the Production Batch’s related tab.

1. From the App Launcher, go to the Production Batch record that you want to add a production batch item to.
2. On the Related tab, under Product Batch Item, click **New**.
3. Select the product item assigned to a user.
4. Select **Active**.
5. In the Remaining Quantity field, enter the number of samples of the product batch to allocate to the user's inventory.
6. Save your changes.