---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e9b2c7fe2c95514e7d1eeda7cc15fa06b9d1e564afe94e108fa3ac7030ffde2
title: Create a Freight Hauling Energy Use Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_freight_hauling_energy_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_freight_hauling_energy_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdd0ba360c5114e30051d18657e93375e494548981e82eb9f5915f8d7b44c1bb
description: Create a record for movement of freight by air, rail, sea, or road. The freight hauling mode must match the mode chosen on the freight hauling emissions factor record. Net Zero Cloud automatically performs any unit conversions necessary for calculations.
products:
  - Net Zero
release: "264"
---
# Create a Freight Hauling Energy Use Record

Create a record for movement of freight by air, rail, sea, or road. The freight hauling mode must match the mode chosen on the freight hauling emissions factor record. Net Zero Cloud automatically performs any unit conversions necessary for calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23274e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23274e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23274e75 ">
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

Set the scope 3 category to either Upstream Transportation and Distribution or Downstream Transportation and Distribution. The category that you choose determines how data is allocated between the Scope 3 Emissions from Downstream Transportation Distribution (tCO2e) or Scope 3 Emissions from Scope 3 Upstream Transportation Distribution (tCO2e) on a carbon footprint record.

These energy use fields are calculated based on the input values and the emissions factors:

- CH4 Emissions (kg)
- CO2 Emissions (kg)
- N2O Emissions (kg)
- Scope 3 Emissions (tCO2e)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a freight hauling energy use record:

1. From the App Launcher, find and select **Freight Hauling Energy Use**.
2. Click **New**.
3. Enter a record name.
4. Select a value for Scope 3 Emissions Source.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The emissions factor related to the emissions source is automatically added to this energy use record when you save it. If you select a value for the emissions factor, your selection overrides the emissions factor that is related to the asset.
5. Select a value for Scope 3 Carbon Footprint.
6. Enter weight and distance of the shipment.
    
    The emissions factors required to perform emissions calculations are in the units of weight-distance (for example, tonne-kilometer).
7. Enter information for any optional fields.
8. Save your changes.