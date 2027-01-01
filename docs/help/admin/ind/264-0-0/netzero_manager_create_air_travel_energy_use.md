---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bafd938ccc26ab135094a4722ba20e719f90f848c0dc909396b1546c8505c219
title: Create an Air Travel Energy Use Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_air_travel_energy_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_air_travel_energy_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 826938f94f159c0287827108e45bfe0067275076569a5d4cff834fc42ce93b3d
description: Create a record for all air travel in each reporting period. Associate an air travel record with a vehicle asset to track emissions by region.
products:
  - Net Zero
release: "264"
---
# Create an Air Travel Energy Use Record

Create a record for all air travel in each reporting period. Associate an air travel record with a vehicle asset to track emissions by region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24059e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24059e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24059e72 ">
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

These fields are used for calculations:

- Aircraft Fuel Economy
- Flight Duration
- Other Emissions Factors

These energy use fields are calculated based on the input values and the emissions factors:

- CH4/Passenger-km (kg CO2e)
- CH4/Passenger-mile (kg CO2e)
- CO2/Passenger-km (kg)
- CO2/Passenger-mile (kg)
- N2O/Passenger-km (kg CO2e)
- N2O/Passenger-mile (kg CO2e)
- Scope 3 Emissions (tCO2e)
- Segment Distance (Miles)
- Haul Length

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create an air travel energy use record:

1. From the App Launcher, find and select **Air Travel Energy Use**.
2. Click **New**.
3. Enter a record name.
4. Select a value for Scope 3 Emissions Source.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The emissions factor related to the emissions source is automatically added to this energy use record when you save it. If you select a value for the emissions factor, your selection overrides the emissions factor that is related to the asset.
5. Select a value for Scope 3 Carbon Footprint.
6. Enter a value for Air Travel Emissions Factors.
7. Select a segment distance.
8. Enter a supplemental scope 3 emissions value.
9. Enter information for any optional fields.
10. Save your changes.