---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8698e14a28a16d986991d234c40f70542d4480d6d1baa0602cb96f2dc144596e
title: Calculate Vehicle Asset Carbon Footprints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_howto_calculate_vehicle_asset_carbon_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_howto_calculate_vehicle_asset_carbon_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e0d303b32403b756122a63f33dcbd84b486f1adb642fe7be7961047ffa2ae3
description: Calculate vehicle asset carbon footprints based on the energy consumption data and emissions for an asset source.
products:
  - Net Zero
release: "264"
---
# Calculate Vehicle Asset Carbon Footprints

Calculate vehicle asset carbon footprints based on the energy consumption data and emissions for an asset source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9363e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9363e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9363e72 ">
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

Here's an image that shows the high-level steps to perform vehicle asset carbon accounting.

![Data flows to manage vehicle asset carbon footprint](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_vehicle_asset_carbon_footprint_workflow.png)

1. Load reference data or create emissions Factor records for Other Emissions Factors.
    
    For more information, see [Load Reference Data](https://help.salesforce.com/articleView?id=netzero_admin_reference_data.htm&language=en_US) and [Create an Other Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_sets.htm&release=264.0.0&type=5 "Create a record for all the emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.").
2. Create vehicle asset emissions source records for mobile assets, such as company vehicles or private jets. The emissions factors related to the source record are automatically related to the energy use records related to the source.
    
    For more information, see [Create a Vehicle Asset Emissions Source Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_vehicle_asset_energy_use.htm&release=264.0.0&type=5 "Create a record for each reporting period or fueling record for each fleet vehicle. You can aggregate the fuel used and the distance traveled over multiple trips into a single record. For owned assets, emissions are calculated as scope 1. For leased assets, emissions are calculated as scope 3.").
3. Create other lifecycle emission factor set records to calculate emissions throughout the fuel lifecycle, from extraction to end-of-life. For more information, see [Create an Other Lifecycle Emission Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set.htm&release=264.0.0&type=5 "Create a record for a collection of emissions factors to calculate emissions throughout the fuel lifecycle, from extraction to end-of-life.") and [Create an Other Lifecycle Emission Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set_item.htm&release=264.0.0&type=5 "Create a record for an emissions factor for a fuel to calculate emissions throughout its lifecycle, from extraction to end-of-life.").
4. Create vehicle asset energy use records that capture the energy consumption data for an asset source and emissions from that source for a specific date or date range. When you create an energy use record, if you enter the value for an emissions factor, such as for a specific commercial flight, the entered value overrides the emissions factor related to the asset.
    
    For more information, see [Create a Vehicle Asset Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_vehicle_asset_energy_use.htm&release=264.0.0&type=5 "Create a record for each reporting period or fueling record for each fleet vehicle. You can aggregate the fuel used and the distance traveled over multiple trips into a single record. For owned assets, emissions are calculated as scope 1. For leased assets, emissions are calculated as scope 3.").
5. Based on automation preferences the carbon footprint records are automatically generated or you can create the footprint records related to the emissions based on the energy use records.
    
    For more information, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=netzero_setup_enable_automation.htm&language=en_US), [Conditions for Automatic Creation of Carbon Footprints](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&release=264.0.0&type=5 "When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint."), and [Create a Vehicle Asset Carbon Footprint Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_vehicle_asset_carbon_footprint.htm&release=264.0.0&type=5 "Create carbon footprint records related to the emissions based on the energy use records.").

The table lists the objects that the building blocks for vehicle asset carbon accounting map out connections with.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9363e241">Emissions Source </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9363e244">Energy Use Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9363e247">Applicable Emissions Factors </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9363e250">Carbon Footprint Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Emissions Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d9363e241 ">Vehicle Asset Emissions Source</td>

            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9363e244 ">Vehicle Asset Energy Use</td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d9363e247 ">
              <ul>
                <li>Other Emissions Factors</li>

                <li>Other Lifecycle Emission Factor Set</li>

                <li>Other Lifecycle Emission Factor Set Item</li>

              </ul>
            </td>

            <td data-label="Carbon Footprint Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9363e250 ">Vehicle Asset Carbon Footprint</td>

          </tr>
        </tbody>
      </table>