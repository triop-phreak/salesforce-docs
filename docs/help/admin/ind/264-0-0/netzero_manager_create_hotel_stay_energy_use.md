---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 717365ee352d3077e637cfcca8496344bff67fe5cad51f2e50932652825fa715
title: Create a Hotel Stay Energy Use Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_hotel_stay_energy_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_hotel_stay_energy_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc3fe83713a675baa0de1d24819dd5e72275bef6f0c84b682d01d7132772241
description: Create a record for each individual hotel stay. Associate a hotel stay record with a stationary asset record.
products:
  - Net Zero
release: "264"
---
# Create a Hotel Stay Energy Use Record

Create a record for each individual hotel stay. Associate a hotel stay record with a stationary asset record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41183e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41183e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41183e72 ">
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

Hotel Stay Impact is a scope 3 category, so hotel stay energy use records must match the hotel stay emissions factors record type. The emissions associated with a hotel night are stored in the associated emissions factors record and averaged by country. Net Zero Cloud includes data for multiple countries.

Use a Net Zero Cloud record, edit a record, or create your own if you have a more specific emissions factor. These fields are used for calculations:

- Number of Nights
- Number of Rooms
- Hotel Stay Emissions Factor

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note The Business Travel Impact Analytics dashboard shows the **Vendor Name** field instead of the **Hotel Name** field.

These energy use fields are calculated based on the input values and the emissions factors:

- Emissions Factor/Room per Night (kg CO2e)
- Scope 3 Emissions (tCO2e)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a hotel stay energy use record:

1. From the App Launcher, find and select **Hotel Stay Energy Use**.
2. Click **New**.
3. Enter a record name.
4. Select a value for Scope 3 Emissions Source.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The emissions factor related to the emissions source is automatically added to this energy use record when you save it. If you select a value for the emissions factor, your selection overrides the emissions factor that is related to the asset.
5. Select a value for Scope 3 Carbon Footprint.
6. Enter a value for Hotel Stay Emissions Factor.
7. Select the number of rooms.
8. Enter a supplemental scope 3 emissions value.
9. Enter information for any optional fields.
10. Save your changes.