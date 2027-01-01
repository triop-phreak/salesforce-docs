---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a486c3ff1b83b44b68d26b0cf355eeb452952dc70ce572018cab6427540e5c1c
title: Create a Record for Vehicle Asset Carbon Footprint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_vehicle_asset_carbon_footprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_vehicle_asset_carbon_footprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92b614d410ae7a10e7e09e872fff0eedcac4883bd8950c75293f8acaa7afc867
description: Create carbon footprint records related to the emissions based on the energy use records.
products:
  - Net Zero
release: "264"
---
# Create a Record for Vehicle Asset Carbon Footprint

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9774e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9774e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9774e72 ">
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

1. From Vehicle Asset Carbon Footprints, click **New**.
2. Enter a record name.
3. Select the vehicle type.
4. To indicate the workflow status of the record, select a footprint stage.
5. Enter the vehicle asset emissions source.
    
    When consolidating emissions, the carbon footprint is associated with the account name selected on the stationary asset environmental source.
6. If you’re accounting for multiple companies in a single Salesforce org, to consolidate emissions across all companies in your organizational structure, select the annual emissions inventory of the parent company.
7. To adjust emissions inputs for factors that aren’t indicated on the record types, enter values for these fields:
    
    - Supplemental Scope 1 Emissions (tCO2e)
    - Supplemental Scope 2 Location-Based Emissions
    - Supplemental Scope 2 Market-Based Emissions
    - Supplemental Scope 3 Upstream Emissions
    - Supplemental Scope 3 Downstream Emissions
8. Enter information for any optional fields.
9. Save your changes.
10. To view the related energy use records, click **Related**.
11. To add new energy use records for this asset category, in the Energy Uses section, click **New**.
    
    The Details page is updated with the total energy use summary information.

These carbon footprint fields are calculated based on the input values and the emissions factors:

- Carbon Inventory Record Count
- Total Scope 3 Downstream Emissions (tCO2e)
- Total Scope 3 Upstream Emissions (tCO2e)
- Total Fuel Consumption (Gallons)
- Total Fuel Consumption (Liters)
- Total Scope 1 Emissions (tCO2e)
- Total Scope 2 Location-Based Emissions
- Total Scope 2 Market-based Emissions
- Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).