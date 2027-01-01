---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec136333b0c9ae6d19b1aaebc1a20f0e934b1139bb2ea0cef36ebe58f3ef2bf8
title: Create a Vehicle Asset Energy Use Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_vehicle_asset_energy_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_vehicle_asset_energy_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eae52193547c4358711e4ce22a9678081a649e9b30dbcbec743aad3871f5a031
description: Create a record for each reporting period or fueling record for each fleet vehicle. You can aggregate the fuel used and the distance traveled over multiple trips into a single record. For owned assets, emissions are calculated as scope 1. For leased assets, emissions are calculated as scope 3.
products:
  - Net Zero
release: "264"
---
# Create a Vehicle Asset Energy Use Record

Create a record for each reporting period or fueling record for each fleet vehicle. You can aggregate the fuel used and the distance traveled over multiple trips into a single record. For owned assets, emissions are calculated as scope 1. For leased assets, emissions are calculated as scope 3.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32355e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32355e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32355e72 ">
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

The fields that are used for emissions calculations depend on whether the asset is a fleet vehicle or a private jet, only few fields are used for emissions calculations.

- Fleet vehicle: To track emissions by region, associate a fleet vehicle record type with a vehicle asset record. These fields are used for calculations:
    
    - Other Emissions Factors
    - Other Lifecycle Emission Factor Set
    - Fuel Consumption
    - Fuel Consumption Unit
    - Fuel Efficiency
    - Fuel Efficiency Unit
    - Fuel Type
    - Distance
- Private jet: To track emissions by region, associate a private jet record type with a vehicle asset record. These fields are used for calculations:
    
    - Other Emissions Factors
    - Other Lifecycle Emission Factor Set
    - Fuel Consumption
    - Fuel Consumption Unit
    - Aircraft Fuel Economy (gal/h)
    - Aircraft Fuel Economy Unit
    - Aircraft Fuel Economy
    - Fuel Type
    - Distance

Calculations for CO2 use total fuel used, while calculations for CH4 and N2O use total distance traveled. Distance traveled is calculated from the fuel used and the fuel efficiency fields, and fuel efficiency is calculated from the distance traveled and the fuel used fields. You can use either distance traveled or fuel efficiency, but distance traveled is prioritized in calculations. Distance traveled can be entered in miles or kilometers.

These energy use fields are calculated based on the input values and the emissions factors:

- CH4 Emissions (kg)
- CO2 Emissions (kg)
- N2O Emissions (kg)
- Scope 1 Emissions (tCO2e)
- Scope 2 Location-Based Emissions (tCO2e)
- Scope 2 Market-Based Emissions (tCO2e)
- Total Fuel Consumption (US Gallons)
- Total Fuel Consumption (Liters)
- Scope 3 Downstream Emissions (tCO2e)
- Scope 3 Upstream Emissions (tCO2e)
- Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)
- Scope 3 CH4 Emissions from Fuel and Energy-Related Activity (Kg)
- Scope 3 CO2 Emissions from Fuel and Energy-Related Activity (Kg)
- Scope 3 N2O Emissions from Fuel and Energy-Related Activity (Kg)
- Aircraft Fuel Economy (Gallons per Hour)
- Fuel Efficiency (mpg)
- Fuel Efficiency
- Distance

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a vehicle asset energy use record:

1. From the App Launcher, find and select **Vehicle Asset Energy Use**.
2. Click **New**.
3. Enter a record name.
4. Select a value for Vehicle Asset Emissions Source.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The emissions factors related to the asset are automatically added to this energy use record when you save it. If you select a value for any of the emissions factors, your selection overrides the emissions factors that are related to the asset.
5. The Company-Owned Asset value is derived from vehicle asset emissions source. This value affects calculations for scope 1 and scope 2 emissions.
6. Select an Other Emissions Factor Set Item record as value for Other Emissions Factors.
7. To calculate emissions over the full fuel lifecycle for fuels, from extraction to end-of-life, select an other lifecycle emission factor set.
8. To override the emissions scope allocation for a fuel type used in a vehicle asset, specify the carbon emissions scope allocation value.
9. Select a fuel type and a matching fuel consumption unit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note When you select the diesel fuel type, which can be a stationary or a mobile fuel type, ensure that the Other Emissions Factor Set Item record selected is associated with the appropriate emissions factor units for diesel. For more information, see Other Emissions Factor Set Item Supplied Emission Factors in [Conversion Factors](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_calc_conversion_factors.htm).
10. Enter a value for fuel consumption, fuel efficiency, or distance. If any of the two values are entered, the third gets calculated.
    
    - For a fleet vehicle, if you enter the distance and fuel consumption, then the fuel efficiency is calculated. If you enter ‌fuel efficiency and fuel consumption, then the distance is calculated. If you enter the distance and fuel efficiency, then the fuel consumption is calculated.
    - If fuel type is electricity, you must enter either distance or fuel consumption.
    - For a fleet vehicle, if you enter only the distance, then the emissions are calculated based only on the distance.
    - For a fleet vehicle, if you enter only the fuel consumption, then the emissions are calculated based only on the consumption, where the correct emissions factor units are applied.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note To facilitate adjustment of aggregate values in the vehicle asset energy use records, you can enter a negative number for the fuel consumption, fuel efficiency or distance. This will result in a negative calculated emission values on the scope emissions. The negative values then roll up to the vehicle asset carbon footprint and the annual emissions inventory.
11. Enter information for any optional fields.
12. Save your changes.