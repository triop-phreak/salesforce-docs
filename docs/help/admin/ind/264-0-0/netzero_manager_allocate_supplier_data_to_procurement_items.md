---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f0cceff07ab98c6fb95baa5fde9c8c876211f32209918bd17a9dec3938665a2
title: Allocate Supplier Data to Procurement Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_allocate_supplier_data_to_procurement_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_supplier_data_to_procurement_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08142dd63c16932a9b3352b3d07466e364540d3fa875e86f7a12702c7c627a2f
description: Allocate the Final Scorecard Emissions in Supplier Scorecard to the Allocated Scorecard Emissions (tCO2e) in the related Scope 3 Procurement Item based on the selected Scope 3 Emissions Calculation Measure.
products:
  - Net Zero
release: "264"
---
# Allocate Supplier Data to Procurement Items

Allocate the Final Scorecard Emissions in Supplier Scorecard to the Allocated Scorecard Emissions (tCO2e) in the related Scope 3 Procurement Item based on the selected Scope 3 Emissions Calculation Measure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8834e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8834e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8834e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the records or who has Modify All Records access to the records can view or modify the record. To enable a user to have Modify All Records access to the records, your Salesforce administrator must enable the Modify All Records access for the user on the required object. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. From the App Launcher, find and select **Sustainability Scorecard**.
2. Select a scorecard record.
3. Click **Allocate Final Scorecard Emissions** from quick actions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Users who haven’t created the scorecard record or who don’t have Modify All Records access to the record can’t see the Allocate Final Scorecard Emissions button.
4. The final scorecard emissions in Sustainability Scorecard are automatically allocated to the related allocated scorecard emissions in scope 3 procurement item.
    
    Allocations are based on the ratio of calculated scope 3 emissions or on the spent amount. For example, if final scorecard emissions in Sustainability Scorecard = 15,000 and there are three related scope 3 procurement items, the allocated scorecard emissions in scope 3 procurement items are automatically allocated based on the Allocate Scorecard Emissions Based on Spent Amount setting.
    
    See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&language=en_US).
    
    If Allocate Scorecard Emissions Based on Spent Amount isn’t turned on, allocate the final scorecard emissions in Sustainability Scorecard to the related allocated scorecard emissions in the Scope 3 Procurement Item based on the ratio of calculated scope 3 emissions.
    
         
    | Procurement Item Name | Spent Amount | Emissions Per Rate | Calculated Scope 3 Spend-Based Emissions (tCO2e) | Allocation Percentage (Scope 3 Spend-Based Emissions (tCO2e)/Total Emissions) | Allocated Scorecard Emissions (tCO2e) (Final scorecard emissions/Allocation Percentage) |
    | --- | --- | --- | --- | --- | --- |
    | Entry 1 | $700 | $14.29 | 10000 | 50 | 7500 |
    | Entry 2 | $1,000 | $3 | 3000 | 15 | 2250 |
    | Entry 3 | $300 | $23.33 | 7000 | 35 | 5250 |
    | Total |   |   | 20000 |   | 15000 |
    
    If Allocate Scorecard Emissions Based on Spent Amount is turned on, allocate the final scorecard emissions in Sustainability Scorecard to the related allocated scorecard emissions in the Scope 3 Procurement Item based on the spent amount.
    
         
    | Procurement Item Name | Spent Amount | Emissions Per Rate | Calculated Scope 3 Spend-Based Emissions (tCO2e) | Allocation Percentage (Spent Amount/Total Spent Amount) | Allocated Scorecard Emissions (tCO2e) (Final scorecard emissions/Allocation Percentage) |
    | --- | --- | --- | --- | --- | --- |
    | Entry 1 | $700 | $14.29 | 10000 | 35 | 5250 |
    | Entry 2 | $1,000 | $3 | 3000 | 50 | 7500 |
    | Entry 3 | $300 | $23.33 | 7000 | 15 | 2250 |
    | Total |   |   | 20000 |   | 15000 |
    
    After allocation, the Scope 3 Emissions Calculation Type value in Scope 3 Procurement Item is set based on the Scope 3 Emissions Calculation Measure value in Sustainability Scorecard.
    
    Calculation Measure and Calculation Type  
    | Scope 3 Emissions Calculation Measure in Sustainability Scorecard | Scope 3 Emissions Calculation Type in Scope 3 Procurement Item |
    | --- | --- |
    | Spend Based | Calculated Scope 3 Emissions |
    | Revenue Based | Allocated Scorecard Emissions |
    | Percentage Based | Allocated Scorecard Emissions |
    | Supplier Provided | Allocated Scorecard Emissions |
5. In Scope 3 Procurement Item, depending on the calculation type, these values are automatically calculated.
    
    - Scope 3 Spend-Based Emissions (tCO2e): This value is calculated when the calculation type is Procurement Emissions Factor Set.
    - Allocated Scorecard Emissions (tCO2e): This value is calculated when the calculation type is Sustainability Scorecard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If a scorecard is attached and allocated to a specific procurement item, Sustainability Scorecard is selected automatically.
6. After the calculation is completed, the AllocationStatus is set to Allocated.