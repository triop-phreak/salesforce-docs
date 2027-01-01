---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a3aeef09b135c3361ef002ac75c21fc5671f7b8c3762cb7fd514a70444ead1d
title: Create a Record for Stationary Asset Carbon Footprint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_stationary_asset_carbon_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_stationary_asset_carbon_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a1d00c8a8ed33704073175e35f3c552b0773c3f8d3745102fd1e8262eabf4cb
description: Create carbon footprint records related to the emissions based on the energy use records.
products:
  - Net Zero
release: "264"
---
# Create a Record for Stationary Asset Carbon Footprint

Create carbon footprint records related to the emissions based on the energy use records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17094e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17094e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17094e72 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note This record is a container for individual footprint item records, which contain the carbon footprints for individual fuel types. See [Calculate Stationary Asset Carbon Footprint Items](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_stationary_asset_carbon_footprint_item.htm&release=264.0.0&type=5 "Calculate the total carbon dioxide equivalent (tCO₂e) emissions of individual fuel types, which are the child records of the stationary asset carbon footprint record.")

1. From Stationary Asset Carbon Footprints, click **New**.
2. Enter a record name.
3. Enter the stationary asset environmental source.
    
    When consolidating emissions, the carbon footprint is associated with the account name selected on the stationary asset environmental source.
4. If you’re accounting for multiple companies in a single Salesforce org, to consolidate emissions across all companies in your organizational structure, select the annual emissions inventory of the parent company.
5. To indicate the workflow status of the record, select a footprint stage.
6. Enter the previous year’s annual carbon footprint value.
7. Select the allocation status of renewable energy for the record.
8. To override the occupied floor area of the related stationary asset, enter an occupied floor area value.
9. To override the total floor area of the related stationary asset, enter a total floor area value.
10. To adjust emissions inputs for factors that aren’t indicated on the record types, enter values for these fields:
    
    - Supplemental Scope 1 Emissions
    - Supplemental Scope 2 Location-Based Emissions
    - Supplemental Scope 2 Market-Based Emissions
    - Supplemental Scope 3 Upstream Emissions
    - Supplemental Scope 3 Downstream Emissions
11. Enter information for any optional fields.
12. Save your changes.
13. To view the related energy use records, click **Related**.
14. To add new energy use records for this asset category, in the Energy Uses section, click **New**.
    
    The Details page is updated with the total energy use summary information.

These carbon footprint fields are calculated based on the input values and the emissions factors:

- Allocated Renewable Energy (kWh)
- Annual Electricity Intensity Variance Percentage
- Average Data Center Power Usage Effectiveness
- Average Monthly Electricity Consumption (kWh)
- Building Energy Intensity
- Carbon Inventory Record Count
- Energy Consumption Intensity (kBtu/m2)
- Energy Consumption Intensity (kBtu/sqft)
- Energy Consumption Intensity (kWh/m2)
- Energy Consumption Intensity (kWh/sqft)
- Energy Intensity Variance Percentage
- Location-Based Electricity from Biomass (kWh)
- Location-Based Electricity from Coal (kWh)
- Location-Based Electricity from Gas (kWh)
- Location-Based Electricity from Hydro (kWh)
- Location-Based Electricity from Nuclear (kWh)
- Location-Based Electricity from Oil (kWh)
- Location-Based Electricity from Solar (kWh)
- Location-Based Electricity from Wind (kWh)
- Location-Based Electricity from Other Fuel (kWh)
- Location-Based Electricity from Geothermal (kWh)
- Location-Based Electricity from Other Fossil Fuel (kWh)
- Maximum Variance Above Average Electricity Consumption
- Maximum Variance Below Average Electricity Consumption
- Market-Based Electricity from Biomass (kWh)
- Market-Based Electricity from Coal (kWh)
- Market-Based Electricity from Gas (kWh)
- Market-Based Electricity from Geothermal (kWh)
- Market-Based Electricity from Hydro (kWh)
- Market-Based Electricity from Nuclear (kWh)
- Market-Based Electricity from Oil (kWh)
- Market-Based Electricity from Other Fuel (kWh)
- Market-Based Electricity from Solar (kWh)
- Market-Based Electricity from Wind (kWh)
- Market-Based Electricity from Other Fossil Fuel (kWh)
- Regional Electricity Consumption Intensity (kWh/sqft)
- Regional Energy Consumption Intensity (kBtu/sqft)
- Scope 3 Market-Based Emissions from Fuel and Energy-Related Activity (tCO2e)
- Total Renewable Energy (kWh)
- Total Renewable Energy Percentage
- Total Scope 3 Downstream Emissions (tCO2e)
- Total Scope 3 Upstream Emissions (tCO2e)
- Total Energy Consumption (GJ)
- Total Energy Consumption (kWh)
- Total Energy Consumption (MWh)
- Total Renewable Energy Excluding Hydro (kWh)
- Total Renewable Energy Percentage Excluding Hydro
- Total Scope 1 Emissions (tCO2e)
- Total Scope 2 Location-Based Emissions
- Total Scope 2 Market-Based Emissions
- Year over Year Power Usage Effectiveness Variance Percentage
- Total Building Indirect Energy Consumption (MWh)

These carbon footprint fields are calculated for a data center:

- Data Center IT Diesel Consumption Intensity (kWh/IT kWh)
- Year over Year Power Usage Effectiveness Variance Percentage

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

- **[Calculate Stationary Asset Carbon Footprint Items](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_stationary_asset_carbon_footprint_item.htm&release=264.0.0&type=5)**  
    Calculate the total carbon dioxide equivalent (tCO₂e) emissions of individual fuel types, which are the child records of the stationary asset carbon footprint record.