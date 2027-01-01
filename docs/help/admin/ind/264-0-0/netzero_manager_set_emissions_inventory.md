---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c9fd73e0e07bc750ae7bb365150313ac606f7beae6fe8eef967df6f0d43772a
title: Create an Emissions Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_set_emissions_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_emissions_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcea90dc7406e5e4660da6255de3f83e7dbf63e21cf64127cb25a927a3cfe60f
description: An emissions inventory is the accounting of emissions from a source for a certain period. Science-based targets (SBTs) are developed according to the emissions inventory of the base year, which is the year from when you want to set targets. You can create one emissions inventory record for an account for a specific year. However, you can aggregate emissions across your company’s assets and procurement activities for a year to provide the total annual emissions inventory.
products:
  - Net Zero
release: "264"
---
# Create an Emissions Inventory

An emissions inventory is the accounting of emissions from a source for a certain period. Science-based targets (SBTs) are developed according to the emissions inventory of the base year, which is the year from when you want to set targets. You can create one emissions inventory record for an account for a specific year. However, you can aggregate emissions across your company’s assets and procurement activities for a year to provide the total annual emissions inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40532e72">Permission
              Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40532e72 "> To create an emissions inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40532e72 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span>
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

The SBT Initiative recommends that companies select the most recent year for which data is available as the base or inventory year. We recommend having a full year’s carbon emissions data to set your emissions inventory. An accurate emissions inventory serves as a strong foundation to generate precise short-term and long-term targets.

You can calculate the emissions inventory by using the relevant carbon footprint records in Net Zero Cloud. See [Manage Your Carbon Footprint](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_footprint.htm&release=264.0.0&type=5 "To measure a carbon footprint, Net Zero Cloud employs energy usage records for an asset or a business activity, usually for the calendar or fiscal year. If you’re missing data for any reporting period, you can fill the gaps manually or use system estimates.").

When you set the emissions inventory for SBTs for extended organizational boundaries, you can create or calculate only the parent company’s inventory. You can’t select the account name when you create the annual emissions inventory. The account is set to the parent company account that was set in your internal organizational unit. See [Create an Internal Organizational Unit to Identify the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_internal_organizational_unit_to_identify_parent_company.htm&language=en_US).

1. From the App Launcher, find and select **Science-Based Targets**.
2. Select **Set Emissions Inventory**.
3. Click **New**.
4. Enter a record name.
5. Select the year that the carbon emissions inventory data corresponds to.
6. Enter the emissions values.
    
    - To get the calculated emissions values for the selected year, select Calculate inventory from Net Zero Cloud. Then, select the stages for each footprint based on which the data is aggregated from the footprint records. Net Zero Cloud associates the footprints whose reporting year is the same as the annual emissions inventory and belong to the same account. See [Inventory Calculations](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_is_inventory_automatically_calculated.htm&release=264.0.0&type=5 "Net Zero Cloud aggregates emissions across a company’s assets and procurement activities for a year to provide the total annual emissions inventory. When you calculate an inventory, Net Zero Cloud uses the related carbon footprint records.").
    - To enter the emissions values manually, select **Enter carbon emissions inventory values**.
7. Click **Submit**.
    
    Based on how you entered the values, these emissions categories are either calculated or enabled for manual entry.
    
    - Total Emissions
    - Scope 1 Emissions
    - Scope 2 Emissions
    - Scope 3 GHG Category Emissions
    - Scope 3 GHG Category Emissions %
    
    If you chose to aggregate and calculate the emissions values, the Related tab shows the carbon footprint records used. The volume of data aggregated determines the processing time.
8. To override the calculated values, enter the override values. Net Zero Cloud then recalculates the inventory. Net Zero Cloud recalculates the total emissions values by using only the override values and not by aggregating the carbon footprint records.
9. Save your changes.