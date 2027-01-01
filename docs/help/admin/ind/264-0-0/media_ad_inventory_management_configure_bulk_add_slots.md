---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0bede01818dd70e2897ba65e7a5d65b32a47f76e00e39fcd626051792115152
title: Configure Bulk Addition of Inventory Slots to Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure_bulk_add_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_bulk_add_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1910bdb155f6aefc63644612de0833c1eaba3ede181af4e2a36bddf68cf6ecb1
description: "Bulk add extends the Advertising Inventory Calendar so that planners can select multiple rows and cells. The feature uses the Advertising Inventory: Add Bulk Slots to Media Plan flow to validate the selected inventory and submit the line items for asynchronous processing."
products:
  - Media
release: "264"
---
# Configure Bulk Addition of Inventory Slots to Media Plans

Bulk add extends the Advertising Inventory Calendar so that planners can select multiple rows and cells. The feature uses the Advertising Inventory: Add Bulk Slots to Media Plan flow to validate the selected inventory and submit the line items for asynchronous processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34836e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34836e62 ">To configure the bulk add feature:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34836e62 ">
              <p>Media Cloud Runtime (For Platform users)</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Media Cloud Base User (For Managed package users)</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Ad Availability View Configurations** .
2. Click **New**, and add a name for the record.
3. Select **Is Active**.
4. For the configuration key, enter:
    
    ```json
    bulk-add-slots-to-media-plan
    ```
5. For the configuration key, enter true.
6. For the usage type, select **Pricing**.
7. Save your changes.