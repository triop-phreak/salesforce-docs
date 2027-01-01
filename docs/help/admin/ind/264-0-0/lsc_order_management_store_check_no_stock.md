---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7063916c37e4f47963751b135daf2ee240a906b8b8fe07b762927891719b791d
title: Configure No Stock Toggle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_no_stock.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_no_stock.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52cdbe03762c54a1052ef47e931b7c34bc4d2f4d2c7c17e46266ea1b17998d9c
description: Create a toggle that field reps can use to track when there's no stock for a product.
products:
  - Life Sciences
release: "264"
---
# Configure No Stock Toggle

Create a toggle that field reps can use to track when there's no stock for a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197130e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197130e66 ">To configure No Stock toggle:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197130e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Create an assessment indicator definition with these settings.
    1. Select Indicator Field Type as **Boolean**.
    2. Select Assessment KPI as **No Stock**.
2. Associate the AID with an assessment task.
    
    If a field rep enters partial KPI values for a product and then marks it No Stock, the row is unavailable and the entered values are hidden. If the rep then clears No Stock before saving or submitting the store check, the previously entered values are restored automatically. However, a captured photo isn't restored the same way. If a photo was taken before No Stock was selected, the rep must retake another photo after clearing the flag.