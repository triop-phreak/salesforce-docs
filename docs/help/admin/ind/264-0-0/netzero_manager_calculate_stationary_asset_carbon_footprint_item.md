---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a54ff1e43e41b2e073369f49c29041d1f60f578771cb66ef81e2f23e637d60
title: Calculate Stationary Asset Carbon Footprint Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_stationary_asset_carbon_footprint_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_stationary_asset_carbon_footprint_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02bfe8696b5bb2ce0e9df2dc7511f515352099634f00382e0c41937d8addd6aa
description: Calculate the total carbon dioxide equivalent (tCO₂e) emissions of individual fuel types, which are the child records of the stationary asset carbon footprint record.
products:
  - Net Zero
release: "264"
---
# Calculate Stationary Asset Carbon Footprint Items

Calculate the total carbon dioxide equivalent (tCO₂e) emissions of individual fuel types, which are the child records of the stationary asset carbon footprint record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4634e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4634e72 ">To calculate carbon footprints:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4634e72 ">Carbon Accounting User</td>

          </tr>
        </tbody>
      </table>

Net Zero Cloud calculates these carbon footprint fields based on the input values and the emissions factors

- Annual Electricity Intensity Variance Percentage
- Energy Consumption Intensity (kWh/m2)
- Energy Consumption Intensity (kWh/sqft)
- Previous Year Annual Carbon Footprint Item
- Previous Year Annual Energy Consumption Intensity (kWh/m2)
- Previous Year Annual Energy Consumption Intensity (kWh/sqft)
- Total Emissions (tCO2e)
- Total Emissions Using Market-Based Method (tCO2e)
- Total Energy Consumption (kWh)
- Total Energy Consumption (GJ)

If the record type of the stationary asset environmental source is Data Center and the fuel type is Electricity, then two stationary asset carbon footprint item records are created. One is for fuel type IT Electricity, which doesn't include the power usage effectiveness factor, so it only represents the electricity consumption from IT equipment. The other is for fuel type Electricity, which includes the power usage effectiveness factor, thus accounting for the total electricity consumption, including non-IT equipment.

See [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).