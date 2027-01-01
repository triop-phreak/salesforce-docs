---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce42a59e4cb2a3e9b1ca7559846cc2b52657308c1d6ea4c750e32df7d1e8cefc
title: Acknowledge Received Samples from Transfers and Shipments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_acknowledge_received_samples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_acknowledge_received_samples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64cba6f4594843dcc4282fb5a7bad954df449d461ff54b22cf260e05df63f90f
description: In the Sample Inventory Management dashboard, confirm the receipt of samples transferred to you from a sales rep or when your inventory is replenished. After you acknowledge receipt, your sample inventory count is updated.
products:
  - Life Sciences
release: "264"
---
# Acknowledge Received Samples from Transfers and Shipments

In the Sample Inventory Management dashboard, confirm the receipt of samples transferred to you from a sales rep or when your inventory is replenished. After you acknowledge receipt, your sample inventory count is updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105548e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105548e66 ">To acknowledge received samples:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105548e66 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

When you accept a lower quantity than the quantity that was sent, the operation is flagged as an exception. For more information, see [Partial Acceptance of Transferred Samples in Manage Sample Inventory](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_manage_samples.htm&release=264.0.0&type=5 "Sample Inventory Management provides a unified view of transactions, shipments, inventory counts, and assigned batches. Stay on top of items that require urgent attention, such as pending acknowledgments of transferred samples. Track inventory operations in a timeline, create product requests, and submit your inventory counts all on one screen.").

1. From the App Launcher, find and select **Sample Inventory Management**.
2. Under Received Inventory Acknowledgments, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png) to receive the inventory.
3. Check the details of the transfer, and confirm the quantity that you're accepting.
4. Add a comment.
    
    A comment is required when you accept a quantity that's lower than the quantity that was sent on a system-created Transfer In. In all other cases, a comment is optional.
5. Save your changes.