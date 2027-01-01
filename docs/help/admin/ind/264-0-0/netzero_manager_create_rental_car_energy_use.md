---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b79190916bd503d8451b01aea1328f707b187d7529ecf4b161fcca7d5994c3
title: Create a Rental Car Energy Use Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_rental_car_energy_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_rental_car_energy_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25fa09c7dc27d8260c320be4f516c8cf7563d8485d07dd7cc60192fb5a89eda4
description: Create a rental car record for each rental car. Rental cars are scope 3 category, so rental car energy use records must match the rental car emissions factors.
products:
  - Net Zero
release: "264"
---
# Create a Rental Car Energy Use Record

Create a rental car record for each rental car. Rental cars are scope 3 category, so rental car energy use records must match the rental car emissions factors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12510e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12510e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12510e72 ">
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

Use one of these methods to calculate rental car scope 3 emissions:

- Obtain aggregated values from rental car vendors for greenhouse gas emissions in metric tons of CO2 equivalent (tCO2e). Enter the value in Vendor-Provided Emissions (tCO2e). This value overrides the total scope 3 emissions value.
- Enter the distance, the distance unit, and the fuel efficiency of the rental car on the associated rental car emissions factors record. The fuel efficiency can be entered in miles per US gallon or liters per 100 kilometers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note The Business Travel Impact Analytics dashboard shows the Vendor Name field instead of the Rental Car Company Name field.

You can use the five inbuilt rental car emissions factor records to enter data for different rental car size categories or create your own rental car travel categories.

These energy use fields are calculated based on the input values and the emissions factors:

- Fuel Efficiency (L/100 km)
- Fuel Efficiency (mpg)
- Scope 3 Emissions (tCO2e)
- Total Fuel Consumption (US Gallons)
- Total Fuel Consumption (Liters)
- CH4 Emissions (kg)
- CO2 Emissions (kg)
- N2O Emissions (kg)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a rental car energy use record:

1. From the App Launcher, find and select **Rental Car Energy Use**.
2. Click **New**.
3. Enter a record name.
4. Select a value for Scope 3 Emissions Source.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The emissions factor related to the emissions source is automatically added to this energy use record when you save it. If you select a value for the emissions factor, your selection overrides the emissions factor that is related to the asset.
5. Select a value for Scope 3 Carbon Footprint.
6. Enter a value for Vendor-Provided Emissions (tCO2e).
7. Enter a value for Rental Car Emissions Factor.
8. Select a fuel type.
9. Enter a supplemental scope 3 emissions value.
10. Enter information for any optional fields.
11. Save your changes.