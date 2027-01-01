---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af97e8f3d3f22918eaa6559f7cefaeda8f8f925b0ba1ba1ac06386cbe7a2af74
title: Transfer Sample Inventory Between Users and Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_transfer_out.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_transfer_out.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef547260209eef33c1b31e04f34813a25fb196a943fd0d8b7af9e6bd537ecf5e
description: Transfer samples from one user to another user, between locations, or from the central warehouse from the Sample Inventory Management dashboard.
products:
  - Life Sciences
release: "264"
---
# Transfer Sample Inventory Between Users and Locations

Transfer samples from one user to another user, between locations, or from the central warehouse from the Sample Inventory Management dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d186098e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186098e68 ">To transfer inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186098e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- The Destination Address field is blank when you open the operation, until you select a value. Where the available addresses come from depends on the operation type. See [Add an Inventory Location and Address for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_locations_addresses.htm&release=264.0.0&type=5 "In Sample Inventory Management, the Location record represents the inventory that’s currently in a sales rep’s possession, rather than a physical location. Each sales rep is assigned a particular location to help you trace inventory. Create locations and add addresses for the storage of sample inventory.").
    - Transfer In: The destination address is the address of the user who creates the Transfer In, because that user is the one receiving the samples. The source location doesn't determine the destination address in this flow. If the dropdown is empty, the user creating the operation has no address associated with them.
    - Transfer Out: The destination address is the receiver's address, and the available addresses come from the destination location that you select. If the dropdown is empty, no addresses are defined on that destination location record.
- The Destination Address field isn't enforced as a mandatory field across transfer scenarios.

1. From the App Launcher, find and select **Sample Inventory Management**.
2. Under Inventory Timeline, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_inventory_plus.png) and select **New Operation**.
3. Select whether you want to transfer inventory in or out, and then click **Next**.
4. If you’re transferring inventory in, enter these details.
    1. Enter the inventory’s source location and the destination address.
    2. Enter when you want to receive the transfer.
    3. Enter the product and quantity.
    4. Optionally, add the reason for the transfer.
    5. Save your changes.
5. If you’re transferring inventory out, enter these details.
    1. Select the inventory location of the user who you want to transfer the samples to.
    2. For Ship to Name, enter the recipient's name.
    3. Enter the product and quantity.
    4. Optionally, add the reason for the transfer.
    5. Save your changes.

When you receive the requested samples, confirm the receipt. After you acknowledge receipt, your inventory count is automatically updated. See [Acknowledge Received Samples from Transfers and Shipments.](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_acknowledge_received_samples.htm&release=264.0.0&type=5 "In the Sample Inventory Management dashboard, confirm the receipt of samples transferred to you from a sales rep or when your inventory is replenished. After you acknowledge receipt, your sample inventory count is updated.").

#### See Also

- [Customize Actions for Inventory Processes](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_actions_count_operations.htm&release=264.0.0&type=5 "Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.")
- [Select Custom Fields to Use for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_field_sets.htm&release=264.0.0&type=5 "Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.")