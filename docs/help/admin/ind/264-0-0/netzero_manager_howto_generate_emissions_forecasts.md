---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5ee208bb5d8d145c06cb93f7b1a40a7632c2f1cb6ebfde1403161b289142827
title: Generate Emissions Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_howto_generate_emissions_forecasts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_howto_generate_emissions_forecasts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 203753edfe9e0019465450b78cacb96f2c71ded9f0108ef6e03a4cb9fb35a5e2
description: Generate forecasts for your emissions based on the current energy consumption data and emissions for an asset source.
products:
  - Net Zero
release: "264"
---
# Generate Emissions Forecasts

Generate forecasts for your emissions based on the current energy consumption data and emissions for an asset source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26620e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26620e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26620e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's an image that shows the high-level steps to generate forecasts for your emissions.

![Data flows to generate emissions forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_generate_forecasts_workflow.png)

1. Create energy use records that capture the energy consumption data for an asset source and emissions from the source.
    
    For more information, see [Create a Stationary Asset Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_stationary_asset_energy_use.htm&release=264.0.0&type=5 "Create a record for each reporting or billing period per stationary asset.") and [Create a Vehicle Asset Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_vehicle_asset_energy_use.htm&release=264.0.0&type=5 "Create a record for each reporting period or fueling record for each fleet vehicle. You can aggregate the fuel used and the distance traveled over multiple trips into a single record. For owned assets, emissions are calculated as scope 1. For leased assets, emissions are calculated as scope 3.").
2. Based on automation preferences the carbon footprint records are automatically generated or you can create the footprint records related to the emissions based on the energy use records.
    
    For more information, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=netzero_setup_enable_automation.htm&language=en_US), [Conditions for Automatic Creation of Carbon Footprints](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&release=264.0.0&type=5 "When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint."), [Create a Stationary Asset Carbon Footprint Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_stationary_asset_carbon_footprint.htm&release=264.0.0&type=5 "Create carbon footprint records related to the emissions based on the energy use records.") and [Create a Vehicle Asset Carbon Footprint Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_vehicle_asset_carbon_footprint.htm&release=264.0.0&type=5 "Create carbon footprint records related to the emissions based on the energy use records.").
3. Generate an annual emissions inventory record based on the carbon footprint records across scopes for a year.
    
    The record contains emissions data for each emissions activity. For more information, see [Set Emissions Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_emissions_inventory.htm&release=264.0.0&type=5 "An emissions inventory is the accounting of emissions from a source for a certain period. Science-based targets (SBTs) are developed according to the emissions inventory of the base year, which is the year from when you want to set targets. You can create one emissions inventory record for an account for a specific year. However, you can aggregate emissions across your company’s assets and procurement activities for a year to provide the total annual emissions inventory.").
4. Set quantitative targets that align with SBTi's science-based criteria to reduce your company's emissions and get closer to a net zero future.
    
    The target measures from the science-based target records along with the actual emissions data are used to forecast emissions.For more information, see [Set Emissions Reduction Targets](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_emissions_reduction_targets.htm&release=264.0.0&type=5 "You can set quantitative targets that align with SBTi's science-based criteria to reduce your company's emissions and get closer to a net zero future.").
5. Populate forecast and carbon credit-related measures, which are available in the forecast fact records.
    
    For more information, see [Generate Emissions Forecasts for the First Time](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_emissions_forecasts_for_the_first_time.htm&release=264.0.0&type=5 "Forecast sets are required to generate emissions forecasts. A forecast set contains information necessary to generate the forecast for an account and considers custom dimensions, frequencies, and measures. The emissions forecast for an account is generated based on its business measures, such as revenue or employee count, and the actual emissions data from previous years."). Create an advanced account forecast partner set record that serves as the entry point to the forecasting grid.