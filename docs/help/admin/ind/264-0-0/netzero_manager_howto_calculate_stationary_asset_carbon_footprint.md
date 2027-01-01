---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c27722a730a0cdc97d42b441f8168a05bf26d5701dcbc6c4bab5e682e2fa2313
title: Calculate Stationary Asset Carbon Footprints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_howto_calculate_stationary_asset_carbon_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_howto_calculate_stationary_asset_carbon_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af76313765f66356a9e56265b9fb57bfa603db53932a2e2fbc697f87512f4739
description: Calculate stationary asset carbon footprints based on the energy consumption data and emissions for an asset source.
products:
  - Net Zero
release: "264"
---
# Calculate Stationary Asset Carbon Footprints

Calculate stationary asset carbon footprints based on the energy consumption data and emissions for an asset source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28513e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28513e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28513e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p>Net Zero Cloud Admin</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero
                Cloud Light</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's an image that shows the high-level steps to perform stationary asset carbon accounting.

![Data flows to manage stationary asset carbon footprint](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_stationary_asset_carbon_footprint_workflow.png)

1. Load reference data or create emissions factor records for Electricity Emissions Factors, Refrigerant Emissions Factors, and Other Emissions Factors.
    
    For more information, see[Load Reference Data](https://help.salesforce.com/articleView?id=netzero_admin_reference_data.htm&language=en_US), or [Create an Other Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_sets.htm&release=264.0.0&type=5 "Create a record for all the emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type."), [Create an Electricity Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_electricity_emissions_factor_set.htm&release=264.0.0&type=5 "Create a record for each factor that you use to convert electricity usage into estimating carbon dioxide equivalent (CO2e), carbon dioxide (CO2), methane (CH4), and nitrous oxide (N2O) emissions values."), and [Create a Refrigerant Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_refrigerant_emissions_factor.htm&release=264.0.0&type=5 "Create a record for the global warming potential values for individual refrigerants. Global warming potential compares the atmospheric radiative forcing of one molecule of refrigerant to that of carbon dioxide.").
2. Create electricity lifecycle emission factor set records to calculate greenhouse gas emissions throughout the lifecycle of electricity. For more information, see [Create an Electricity Lifecycle Emission Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_electricity_lifecycle_emissions_factor_set.htm&release=264.0.0&type=5 "Create a record for each factor you use to calculate greenhouse gas emissions throughout the lifecycle of electricity. It includes emissions from the production of electricity and losses during the transmission and distribution of each kilowatt hour (kWh) of electricity.").
3. Create other lifecycle emission factor set records to calculate emissions throughout the fuel lifecycle, from extraction to end-of-life. For more information, see [Create an Other Lifecycle Emission Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set.htm&release=264.0.0&type=5 "Create a record for a collection of emissions factors to calculate emissions throughout the fuel lifecycle, from extraction to end-of-life.") and [Create an Other Lifecycle Emission Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set_item.htm&release=264.0.0&type=5 "Create a record for an emissions factor for a fuel to calculate emissions throughout its lifecycle, from extraction to end-of-life.").
4. Create Stationary Asset Environmental Source records for stationary assets, such as office buildings, data centers, or warehouses that generate carbon emissions.
    
    For more information, see [Create a Stationary Asset Environmental Source Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_building_asset.htm&release=264.0.0&type=5 "A building asset, such as an office building, data center, or warehouse, is considered a stationary asset environmental source. For energy use records and carbon footprint records, a stationary asset is categorized as a commercial building or a data center. You can also include residential, multifamily, and industrial buildings under the commercial building category.").
5. Create Stationary Asset energy use records that capture the energy consumption data for an asset source and emissions from the source for a specific date or date range.
    
    For more information, see [Create a Stationary Asset Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_stationary_asset_energy_use.htm&release=264.0.0&type=5 "Create a record for each reporting or billing period per stationary asset.").
6. Based on automation preferences the carbon footprint records are automatically generated or you can create the footprint records related to the emissions based on the energy use records.
    
    For more information, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=netzero_setup_enable_automation.htm&language=en_US), [Conditions for Automatic Creation of Carbon Footprints](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&release=264.0.0&type=5 "When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint."), and [Create a Stationary Asset Carbon Footprint Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_stationary_asset_carbon_footprint.htm&release=264.0.0&type=5 "Create carbon footprint records related to the emissions based on the energy use records.").
7. Automatically generate stationary asset carbon footprint item records, which contain carbon footprints for individual fuel types.

The table lists the objects that the building blocks for stationary carbon accounting map out connections with.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mapping Emissions Sources, Energy Uses, Emissions Factors, and Carbon
          Footprints">
        <caption>Mapping Emissions Sources, Energy Uses, Emissions Factors, and Carbon
          Footprints</caption>
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28513e290">Emissions Source </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28513e293">Energy Use Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28513e296">Applicable Emissions Factors </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28513e299">Carbon Footprint Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Emissions Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d28513e290 ">Stationary Asset Environmental Source </td>

            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28513e293 ">Stationary Asset Energy Use </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d28513e296 ">
              <ul>
                <li>Other Emissions Factors</li>

                <li>Electricity Emissions Factors </li>

                <li>Refrigerant Emissions Factors</li>

                <li>Electricity Lifecycle Emission Factor Set</li>

                <li>Other Lifecycle Emission Factor Set</li>

                <li>Other Lifecycle Emission Factor Set Item </li>

              </ul>
            </td>

            <td data-label="Carbon Footprint Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28513e299 ">
              <p>Stationary
                Asset Carbon Footprint:</p>
              <ul>
                <li>Stationary Asset Carbon Footprint Item (for Electricity) </li>
                <li>Stationary Asset Carbon Footprint Item (for Diesel)</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>