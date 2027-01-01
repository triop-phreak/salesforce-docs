---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b5826cdb16c45b61290964a6390c70da347235136aa023cbd7fd030ebdfb26c
title: Calculate On Hold Quantity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_cpit_calculate_onhold_quantity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_cpit_calculate_onhold_quantity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f51b24a98b7119ff17602bd06772a7152718bf1670b557d7e3b95f7edfab9451
description: Calculate the quantity of inventory that must be kept in reserve based on the transaction journal records created for a partner. The partner uploads their point of sale document for your perusal. Here, they mention the units that have been sold to the end-customer. However, instead of directly adjusting the remaining quantity of unsold inventory you have on record for that partner, you can place the mentioned quantity on hold, that is, keep it on reserve till you can assess and approve the transaction record.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Calculate On Hold Quantity

Calculate the quantity of inventory that must be kept in reserve based on the transaction journal records created for a partner. The partner uploads their point of sale document for your perusal. Here, they mention the units that have been sold to the end-customer. However, instead of directly adjusting the remaining quantity of unsold inventory you have on record for that partner, you can place the mentioned quantity on hold, that is, keep it on reserve till you can assess and approve the transaction record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30910e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30910e63 ">To calculate onhold quantity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30910e63 ">​​Channel Partner Inventory for Experience Cloud User</td>

          </tr>
        </tbody>
      </table>

On hold quantity is the inventory quantity that's on hold for being credited, based on the point of sale documents. After approval, the remaining quantity is adjusted based on the onhold quantity.

1. From the App Launcher, find and select **Partner Unsold Inventory Ledgers**.
2. Click **New**.
3. For the Source Type field, select **Point of Sale**.
4. For the transaction type field, select **Debit**.
5. Select the inventory quantity you want to adjust against the PUI.
6. Select the status as **On Hold**.
7. In the Transaction reference field, add the corresponding transaction journal.
8. Save the information.
    
    In the PUI record, the On Hold Quantity and the Remaining Quantity are adjusted based on the onhold debit ledgers. If the on hold ledgers are approved, the remaining quantity remains unchanged, and the onhold quantity is released.
    
    If the onhold ledgers are rejected, the remaining quantity and the onhold quantity are released.