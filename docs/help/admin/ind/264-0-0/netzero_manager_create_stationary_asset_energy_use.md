---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed652cf7d8a20fd1c4a77fe888b38b88107bc1a2d5786d6371ea30d5f738e127
title: Create a Stationary Asset Energy Use Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_stationary_asset_energy_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_stationary_asset_energy_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba8a4703ba0d5d300a330a2f641ac777d2f6511d1690e156531a4b1b7879740
description: Create a record for each reporting or billing period per stationary asset.
products:
  - Net Zero
release: "264"
---
# Create a Stationary Asset Energy Use Record

Create a record for each reporting or billing period per stationary asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38510e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38510e72 ">To enter and modify stationary asset energy use data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38510e72 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p>OR</p>
              <p><span>Net Zero Cloud</span> Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Light</p>
            </td>

          </tr>
        </tbody>
      </table>

The fields that are used for emissions calculations depend on whether the asset is a commercial building or a data center.

- Commercial building: To track emissions by region and carry over data from the asset, such as building floor area and emissions factors, associate the record with a building stationary asset. These fields are used for calculations:
    
    - Allocated Renewable Energy (kWh)
    - Appropriate fields in the Energy Consumption Values section
    - Electricity Emissions Factors (lookup)
    - Market-Based Electricity Emissions Factors (lookup)
    - Occupied Floor Area (only if the Refrigerant Emissions Factor field is populated)
    - Occupied Floor Area Unit
    - Other Emissions Factors (lookup)
    - Other Lifecycle Emission Factor Set (lookup)
    - Electricity Lifecycle Emission Factor Set (lookup)
    - Refrigerant Emissions Factor (lookup)
    - Renewable Energy Type
    - Stationary Asset Environmental Source (lookup)
    
    When you create a record, or when you remove the total floor area or occupied floor area values from an existing record, those fields are initialized from the stationary asset environmental source record.
- Data center: To track emissions by region, associate a data center with a building organization asset. These fields are used for calculations:
    - Appropriate fields in the Energy Consumption Values section
    - Allocated Renewable Energy (kWh)
    - Electricity Emissions Factors (lookup)
    - Market-Based Electricity Emissions Factors (lookup)
    - Other Emissions Factors (lookup)
    - Other Lifecycle Emission Factor Set (lookup)
    - Electricity Lifecycle Emission Factor Set (lookup)
    - Power Usage Effectiveness
    - Refrigerant Emissions Factor (lookup)
    - Renewable Energy Type
    - Stationary Asset Environmental Source (lookup)

These energy use fields are calculated based on the input values and the emissions factors.

- Allocated Energy Attribute Credits (kWh)
- Allocated Energy Attribute Credits from Biomass (kWh)
- Allocated Energy Attribute Credits from Geothermal (kWh)
- Allocated Energy Attribute Credits from Wind (kWh)
- Allocated Energy Attribute Credits from Solar (kWh)
- Fuel Consumption (GJ)
- Fuel Consumption (kWh)
- Location-Based Electricity from Biomass (kWh)
- Location-Based Electricity from Coal (kWh)
- Location-Based Electricity from Gas (kWh)
- Location-Based Electricity from Hydro (kWh)
- Location-Based Electricity from Nuclear (kWh)
- Location-Based Electricity from Oil (kWh)
- Location-Based Electricity from Other Fuel (kWh)
- Location-Based Electricity from Solar (kWh)
- Location-Based Electricity from Wind (kWh)
- Location-Based Electricity from Non-Renewables (kWh)
- Location-Based Electricity from Geothermal (kWh)
- Location-Based Electricity from Other Fossil Fuel (kWh)
- Market-Based CH4 Emissions (kg)
- Market-Based CO2 Emissions (kg)
- Market-Based N2O Emissions (kg)
- Market-Based Electricity from Biomass (kWh)
- Market-Based Electricity from Coal (kWh)
- Market-Based Electricity from Gas (kWh)
- Market-Based Electricity from Hydro (kWh)
- Market-Based Electricity from Nuclear (kWh)
- Market-Based Electricity from Oil (kWh)
- Market-Based Electricity from Other Fuel (kWh)
- Market-Based Electricity from Solar (kWh)
- Market-Based Electricity from Wind (kWh)
- Market-Based Electricity from Non-Renewables (kWh)
- Market-Based Electricity from Geothermal (kWh)
- Market-Based Electricity from Other Fossil Fuel (kWh)
- Normalized Monthly Electricity Consumption (kWh)
- Occupied Floor Area (sqft)
- Power Usage Effectiveness Monthly Range
- Scope 1 Emissions (tCO2e)
- Scope 2 Location-Based Emissions (tCO2e)
- Scope 2 Market-Based Emissions (tCO2e)
- Scope 3 Downstream Emissions (tCO2e)
- Scope 3 Upstream Emissions. (tCO2e)
- Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)
- Scope 3 Market-Based Emissions from Fuel and Energy-Related Activity (tCO2e)
- Scope 3 CH4 Emissions from Fuel and Energy-Related Activity (Kg)
- Scope 3 CO2 Emissions from Fuel and Energy-Related Activity (Kg)
- Scope 3 N2O Emissions from Fuel and Energy-Related Activity (Kg)
- Total Floor Area (sqft)
- Total Renewable Energy (kWh)
- Total Renewable Energy Excluding Hydro (kWh)
- Total Fuel Consumption (kWh)

1. From the App Launcher, find and select **Stationary Asset Energy Use**.
2. Click **New**.
3. Enter a record name.
4. Select a value for Stationary Asset Environmental Source.
    
    The emissions factors related to the asset are added to this energy use record when you save it. If you select a value for an emissions factor, your selection overrides the emissions factor that is related to the asset.
    
    The Company-Owned Asset value is derived from stationary asset environmental source. This value affects calculations for scope 1 and scope 2 emissions.
5. To override the emissions scope allocation for a fuel type used in a stationary asset, specify the carbon emissions scope allocation value. If the scope isn't specified in either the energy use or the asset records, Net Zero Cloud allocates a default scope based on the fuel type and asset ownership. See [How to Override the Default Scope Allocation](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_to_override_default_scope_allocation.htm&language=en_US).
6. Select a fuel type and a matching fuel consumption unit.
7. If the fuel type isn’t electricity or refrigerant, select an Other Emissions Factor Set record as the value for Other Emissions Factors.
    
    When you select the diesel fuel type, which can be a stationary or a mobile fuel type, make sure that the selected Other Emissions Factor Set record is associated with the appropriate Other Emissions Factor Set Item record for diesel. For more information, see Other Emissions Factor Set Item Supplied Emission Factors in [Conversion Factors](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_calc_conversion_factors.htm).
    
    To identify and connect the correct emissions factors based on specific criteria, get emissions factors recommendations for Stationary asset energy use. See [Identify and Apply Correct Emissions Factors](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_identify_apply_correct_emissions_factors.htm&release=264.0.0&type=5 "For companies that have multiple emissions factors over multiple years, finding the right emissions factors for stationary asset energy use can be difficult. You can quickly find the matching emissions factor records based on certain criteria such as the reporting year, country, zip code, and fuel type.").
    
    If the fuel type is electricity, to calculate greenhouse gas emissions over the electricity's full lifecycle, select an electricity lifecycle emissions factor set. This factor set includes emissions from production and losses during the transmission and distribution of each kilowatt-hour (kWh) of electricity.
    
    If the fuel type isn’t electricity, to calculate emissions over the full fuel lifecycle, from extraction to end-of-life, select an other lifecycle emission factor set.
8. If needed, enter information for the optional fields.
9. Save your changes.

- **[Identify and Apply Correct Emissions Factors](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_identify_apply_correct_emissions_factors.htm&release=264.0.0&type=5)**  
    For companies that have multiple emissions factors over multiple years, finding the right emissions factors for stationary asset energy use can be difficult. You can quickly find the matching emissions factor records based on certain criteria such as the reporting year, country, zip code, and fuel type.
- **[Fuel Consumption Units by Fuel Type](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_fuel_consmp_fueltype.htm&release=264.0.0&type=5)**  
    The Stationary Asset Energy Use object represents the energy consumption related to stationary assets across multiple fuel types.

#### See Also

- [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm)