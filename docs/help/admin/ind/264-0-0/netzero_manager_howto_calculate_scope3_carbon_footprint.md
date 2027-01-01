---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a65af5123d6131042ebf9e1134b84df6a707d8ef59e31f99165659638d73f28
title: Calculate Scope 3 Carbon Footprints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_howto_calculate_scope3_carbon_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_howto_calculate_scope3_carbon_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba0b1c212b3397cc8351eb308fe56da0d1b01e546cf7851760d823026f25b67
description: Calculate scope 3 carbon footprints based on the energy consumption data and emissions for an asset source.
products:
  - Net Zero
release: "264"
---
# Calculate Scope 3 Carbon Footprints

Calculate scope 3 carbon footprints based on the energy consumption data and emissions for an asset source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21271e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's an image that shows the high-level steps to perform scope 3 carbon accounting.

![Data flows to manage scope 3 carbon footprint](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_scope_3_carbon_footprint_workflow.png)

1. Load reference data or create emissions factor records.
    
    For more information, see [Load Reference Data](https://help.salesforce.com/articleView?id=netzero_admin_reference_data.htm&language=en_US) or [Create a Procurement Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_emissions_factor_set.htm&release=264.0.0&type=5 "Create a record for all the emissions factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO2e)."), [Create an Air Travel Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_air_travel_emissions_factor.htm&release=264.0.0&type=5 "Create a record for the emissions factors for scope 3 commercial air travel."), [Create a Ground Travel Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_ground_travel_emissions_factor.htm&release=264.0.0&type=5 "Create a record for the emissions factors for scope 3 ground travel."), [Create a Hotel Stay Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_hotel_stay_emissions_factor.htm&release=264.0.0&type=5 "Create a record for the emissions factors for scope 3 hotel stay."), [Create a Freight Hauling Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_freight_hauling_emissions_factor.htm&release=264.0.0&type=5 "Create a record for the emissions factors for scope 3 freight hauling."), and [Create a Rental Car Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_rental_car_emissions_factor.htm&release=264.0.0&type=5 "Create a record for the emissions factors for scope 3 rental car usage.").
2. Create scope 3 emissions Source records for scope 3 activities, such as transportation, purchase of raw materials, and business travel.
    
    For more information, see [Create a Scope 3 Emissions Source Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_asset.htm&release=264.0.0&type=5 "A scope 3 activity that is the source of greenhouse gas emissions is considered a scope 3 emissions source. When you create an energy use record, you can associate the scope 3 emissions source with the record to track carbon sources by activity.").
3. Create energy use records that capture the energy consumption data for an asset source and emissions from the source for a specific date or date range.
    
    For more information, see [Create an Air Travel Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_air_travel_energy_use.htm&release=264.0.0&type=5 "Create a record for all air travel in each reporting period. Associate an air travel record with a vehicle asset to track emissions by region."), [Create a Ground Travel Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_ground_travel_energy_use.htm&release=264.0.0&type=5 "To track emissions by region, associate ground travel records with a scope 3 asset. Create a record for each ground travel type and each reporting period. Ground travel is a scope 3 category, so ground travel energy use records must match the ground travel emissions factors record. The ground travel record types are personal car, taxi, limousine, and subway, train, or trolley. In calculations, Net Zero Cloud treats taxis and limousines identically and the subway, train, and trolley choices identically. All calculations require ground travel emissions factors."), [Create a Freight Hauling Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_freight_hauling_energy_use.htm&release=264.0.0&type=5 "Create a record for movement of freight by air, rail, sea, or road. The freight hauling mode must match the mode chosen on the freight hauling emissions factor record. Net Zero Cloud automatically performs any unit conversions necessary for calculations."), [Create a Rental Car Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_rental_car_energy_use.htm&release=264.0.0&type=5 "Create a rental car record for each rental car. Rental cars are scope 3 category, so rental car energy use records must match the rental car emissions factors."), [Create a Hotel Stay Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_hotel_stay_energy_use.htm&release=264.0.0&type=5 "Create a record for each individual hotel stay. Associate a hotel stay record with a stationary asset record."), or [Create a Scope 3 Procurement Summary Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_procurement_summary.htm&release=264.0.0&type=5 "Create a record represents the amount that the organization spends for an individual procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emissions factor from an associated Procurement Emissions Factor Item record.").
4. Based on automation preferences the carbon footprint records are automatically generated or you can create footprint records related to the emissions based on the energy use records.
    
    For more information, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=netzero_setup_enable_automation.htm&language=en_US), [Conditions for Automatic Creation of Carbon Footprints](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&release=264.0.0&type=5 "When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint."), and [Create a Scope 3 Carbon Footprint Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_scope3_carbon_footprint.htm&release=264.0.0&type=5 "Create carbon footprint records related to the emissions based on the energy use records.").

The table lists the objects that the building blocks for scope 3 carbon accounting map out connections with.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21271e298">Emissions Source </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21271e301">Energy Use Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21271e304">Applicable Emissions Factors </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21271e307">Carbon Footprint Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Emissions Source" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d21271e298 ">Scope 3 Emissions Source </td>

            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e301 ">Air Travel Energy Use </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e304 ">Air Travel Emissions Factors </td>

            <td data-label="Carbon Footprint Type" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d21271e307 ">Scope 3 Carbon Footprint </td>

          </tr>
          <tr class="">
            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e301 ">Ground Travel Energy Use </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e304 "> Ground Travel Emissions Factors</td>

          </tr>
          <tr class="">
            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e301 ">Freight Hauling Energy Use </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e304 ">Freight Hauling Emissions Factors</td>

          </tr>
          <tr class="">
            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e301 ">Rental Car Energy Use </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e304 ">Rental Car Emissions Factors</td>

          </tr>
          <tr class="">
            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e301 ">Hotel Stay Energy Use </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e304 ">Hotel Stay Emissions Factors </td>

          </tr>
          <tr class="">
            <td data-label="Energy Use Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e301 ">
              <p>Scope 3 Procurement Summary: </p>
              <ul>
                <li>Scope 3 Procurement Item (for Business Travel) </li>
                <li>Scope 3 Procurement Item (for Purchased Goods and Services) </li>
              </ul>
            </td>

            <td data-label="Applicable Emissions Factors" class="slds-cell-wrap" style="vertical-align:top;" headers="d21271e304 ">Procurement Emissions Factors</td>

          </tr>
        </tbody>
      </table>