---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42658fe9fc6c3ef6f079da21159c9f2fdd426e80bc203177de2537ca86b915b2
title: Create Object State Values for Order Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_object_state_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06c5f8b288a1c4c119bf5d231c87a79f127a119ed2f0c0f7255421247d7b6343
description: Define the possible states for the order object to establish the stages of your order lifecycle. Ensure the name of your object state values exactly match the API names of your order status picklist values to maintain data integrity.
products:
  - Revenue Cloud
release: "264"
---
# Create Object State Values for Order Lifecycle Management

Define the possible states for the order object to establish the stages of your order lifecycle. Ensure the name of your object state values exactly match the API names of your order status picklist values to maintain data integrity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32069e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32069e72 ">To create object state values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32069e72 ">
              <ul>
                <li>View on orders and object state definitions</li>

                <li>Create on object state values</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

By default, the status field of the order object includes two picklist values: Draft and Activated. Before you create other object state values, create a picklist value for each custom state and sort them in the required sequence. To learn how to use picklists, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?language=en_US&id=platform.updating_picklists.htm).

Add specific status values to your object state definition to represent each stage of the order process.

1. From the App Launcher, find and select **Object State Definitions**.
2. Click the object state definition that you want to add states to.
3. Click **Related**.
4. In the Object State Values section, click **New**.
5. Enter the API name of an order status picklist value.
6. Save your changes.
7. Repeat this step for each status that you want to add.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Reference Record Access Type and Reference Record Layout Field Value fields aren’t applicable for order object state values.