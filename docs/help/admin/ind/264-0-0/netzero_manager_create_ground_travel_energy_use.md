---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2ddd17cac17be1d25b7c1dbb77332110090990b31fb51cd6f22c9da694fa0f5
title: Create a Ground Travel Energy Use Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_ground_travel_energy_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_ground_travel_energy_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ba28e3d24374c60749edb192a1c8cb0a7d39bf87ddb9c0a1149f546740c124f
description: To track emissions by region, associate ground travel records with a scope 3 asset. Create a record for each ground travel type and each reporting period. Ground travel is a scope 3 category, so ground travel energy use records must match the ground travel emissions factors record. The ground travel record types are personal car, taxi, limousine, and subway, train, or trolley. In calculations, Net Zero Cloud treats taxis and limousines identically and the subway, train, and trolley choices identically. All calculations require ground travel emissions factors.
products:
  - Net Zero
release: "264"
---
# Create a Ground Travel Energy Use Record

To track emissions by region, associate ground travel records with a scope 3 asset. Create a record for each ground travel type and each reporting period. Ground travel is a scope 3 category, so ground travel energy use records must match the ground travel emissions factors record. The ground travel record types are personal car, taxi, limousine, and subway, train, or trolley. In calculations, Net Zero Cloud treats taxis and limousines identically and the subway, train, and trolley choices identically. All calculations require ground travel emissions factors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12305e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12305e75 ">To enter and modify ground travel energy use data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12305e75 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p>OR</p>
              <p><span>Net Zero Cloud</span> Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Light</p>
            </td>

          </tr>
        </tbody>
      </table>

For train, taxi, and limo trips, specify the distance and distance unit or the cost of the trip and its currency. Net Zero Cloud converts the distance or trip cost to a carbon emissions value in the related ground travel emissions factor record. Make sure that the currency specified in the ground travel emissions factor record matches the currency specified in your ground travel energy use record.

- If you enter only the distance, then the emissions are calculated based only on the distance.
- If you enter only the trip cost, then the emissions are calculated based only on the trip cost, where the correct emissions factor units are applied.
- If you enter both the distance and trip cost, emissions are calculated based on the distance.

For personal car trips, specify the trip distance in miles or kilometers. Net Zero Cloud converts the trip distance to a carbon emissions value from the ground travel emissions factor record.

Net Zero Cloud calculates the Scope 3 Emissions (tCO2e) Energy Use field based on the input values and the emissions factors.

To simplify emissions reporting and align with the requirements from organizations like CDP, calculate emissions into individual greenhouse gasses like C02, CH4, and N20.

1. From the App Launcher, find and select **Ground Travel Energy Use**.
2. Click **New**.
3. Enter a record name.
4. To determine the emissions factors to use for calculations, select the type of expense.
5. Select a value for the scope 3 emissions source.
    
    The emissions factor related to the emissions source is added to this energy use record when you save it. If you change the value for the emissions factor, your selection overrides the factor that’s related to the asset.
6. Enter the energy consumption values.
7. If needed, enter information for the optional fields.
8. Save your changes.

#### See Also

- [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm)