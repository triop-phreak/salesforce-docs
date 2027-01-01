---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b49bd6e382742115ca964c9be84558a8dc28a2f9ec35c711d5e1c1620399b516
title: Configure Low Stock Tracking During a Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_track_low_no_stock.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_track_low_no_stock.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a95b44c69cfa6ce540d91ddb740852615ac0ad12188fca351d7933742416adb
description: Flag products that are running low, not just fully out of stock, so field users can trigger replenishment before a store loses a sale.
products:
  - Life Sciences
release: "264"
---
# Configure Low Stock Tracking During a Store Check

Flag products that are running low, not just fully out of stock, so field users can trigger replenishment before a store loses a sale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101799e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101799e66 ">To configure low stock tracking during a store check:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101799e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Create an assessment indicator definition with these settings.
    1. Select Indicator Field Type as **Number**.
    2. Select a default comparison rule.
        
        For example, Actual Value is Greater than or Equal to Target Value.
    3. Select Assessment Indicator KPI as **Stock Quantity**.
2. Define a target value for that indicator on the relevant Retail Store KPI record.
3. Associate the AID with an assessment task.
    
    Salesforce calculates the shortfall as the difference between the target stock value and the actual captured value.