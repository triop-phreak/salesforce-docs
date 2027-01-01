---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b95a07f99f182d08f9d014b811d317e4503201f0bfeebd80668190c225b6b5b
title: Return Samples or Mark Transfers As Duplicate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_return_mark_duplicate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_return_mark_duplicate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d3f19fa86aade37d330eceef27c5a0195d9c46f8fae12c8eb3af402332326d
description: Keep your sample inventory levels up-to-date by returning transfers that you don’t need or by marking transfers as duplicate. The Return to Sender option creates a corresponding Transfer In inventory operation record in the sender’s dashboard.
products:
  - Life Sciences
release: "264"
---
# Return Samples or Mark Transfers As Duplicate

Keep your sample inventory levels up-to-date by returning transfers that you don’t need or by marking transfers as duplicate. The Return to Sender option creates a corresponding Transfer In inventory operation record in the sender’s dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140182e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140182e66 ">To return samples or mark transfers as Duplicate:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140182e66 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sample Inventory Management**.
2. In the Inventory Operations Timeline, next to the transfer that you want to return or mark as duplicate, click ![Preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_preview.png).
3. To return a transfer, click **Return to Sender**, and enter these details.
    1. Select a shipping provider.
    2. Enter the shipment’s tracking number.
    3. Enter the reason for the return.
    4. Enter the destination address.
    5. Click **Return**.
4. To remove a duplicate transfer, click **Mark as Duplicate**.