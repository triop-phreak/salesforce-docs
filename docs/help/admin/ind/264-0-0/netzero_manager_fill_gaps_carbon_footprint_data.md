---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 400c93042a48c143dac023420db31160fff9c1107fb5b90aa8ae84c57eb99897
title: Fill Gaps in Your Energy Use Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_fill_gaps_carbon_footprint_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_fill_gaps_carbon_footprint_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 867328994a1473be0ce300776cfd9d428ea921080cad31d8bc1227e2cfae73d3
description: Fill any gaps in the energy use data for a stationary asset categorized as a commercial building either by using system estimates or by entering the data manually.
products:
  - Net Zero
release: "264"
---
# Fill Gaps in Your Energy Use Data

Fill any gaps in the energy use data for a stationary asset categorized as a commercial building either by using system estimates or by entering the data manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14606e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14606e70 ">To fill data gaps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14606e70 "><span>Net Zero Cloud</span> Manager</td>

          </tr>
        </tbody>
      </table>

To see data gap filling in action, check out this video.

1. From the App Launcher, find and select **Data Gaps**.
2. To get the latest data gap percentages for the stationary asset environmental sources, click **Recalculate Data Gaps**.
    
    The time required for recalculation depends on the number of energy use records.
3. Select a stationary asset environmental source record of type Commercial Building and click **Fill Data Gaps**.
    
    Currently, data gap filling isn’t supported for stationary asset environmental source records of type Data Center.
4. To associate energy use records for the stationary asset, which aren’t associated with the carbon footprint record, select records to associate with the carbon footprint record, and click **Connect to Carbon Footprint**.
    1. In the Connect to Carbon Footprint dialog, select a carbon footprint and click **Connect Records**.
        
        For more information, see [How are Data Gaps From Unassociated Energy Use Records Filled?](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_unassociated_energy_use_records_filled.htm&release=264.0.0&type=5 "Energy use records that share the stationary asset and reporting period can exist without being associated with a carbon footprint record, creating data gaps.")
    2. Click **Next**.
5. To update the energy use records with date issues, such as missing dates, overlapping reporting periods, or out-of-range dates, edit the Start Date and End Date for the records, and click **Review and Save**.
    1. Review your changes and save your changes.
        
        For more information, see [How are Data Gaps From Reporting Date Related Issues Filled?](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_reporting_date_related_issues_filled.htm&release=264.0.0&type=5 "Energy use records that are associated with a carbon footprint record can have issues with their reporting dates, creating data gaps.")
    2. Click **Next**.
    3. To fill energy use data gaps, select the fuel type.
    4. To change the fill method, click **Update Fill Method**.
    5. To create the energy use records, save your changes.
        
        For more information, see [How are Data Gaps From Missing Energy Use Data Filled?](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_missing_energy_use_data_filled.htm&release=264.0.0&type=5 "Energy use data for a fuel type can be missing from the carbon footprint data, creating data gaps. To resolve these data gaps, the data-gap-filling process provides fill data estimates for the energy use data. A daily average of energy consumption is calculated for the selected fuel type for the carbon footprint reporting year. The averages are calculated in kWh, a common unit across energy use records.")
    6. Click **Finish**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note You can’t fill data gaps if your carbon footprint record is locked. For more information, see [Lock Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_record.htm&release=264.0.0&type=5 "Lock footprint records to ensure appropriate governance of your sustainability data. Locking footprint records ensures that no data changes are made to the footprint or underlying energy use records, generated waste, or the procurement data entry records after the footprint is completed and finalized. Lock records that you don’t want to be recalculated manually or by a system process. When you lock a footprint record, all energy use or generated waste records associated with that footprint are locked.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Refrigerant fuel type isn’t supported for data-gap filling.

Alternatively, you can fill data gaps from the carbon footprint record. Then, use the Fill Data Gaps option from the actions menu of the carbon footprint record.

You can identify the energy use records that are created by the data-gap-filling process when:

- System Generated Energy Use Records Included is selected.
- Data Gap Filling Method Name contains the fill method.
- Final Energy Consumption contains the calculated value.