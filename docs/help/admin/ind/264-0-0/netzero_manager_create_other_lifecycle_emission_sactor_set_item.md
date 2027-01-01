---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cec96dfced02467df41f74be32d17ec7fdf97853501e44a4c3535758b831b94
title: Create an Other Lifecycle Emission Factor Set Item Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_other_lifecycle_emission_sactor_set_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28cb998b18bde1b05f276abb2079be9638a2d3d16b3826b6fea14bd95ff11ec5
description: Create a record for an emissions factor for a fuel to calculate emissions throughout its lifecycle, from extraction to end-of-life.
products:
  - Net Zero
release: "264"
---
# Create an Other Lifecycle Emission Factor Set Item Record

Create a record for an emissions factor for a fuel to calculate emissions throughout its lifecycle, from extraction to end-of-life.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9111e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9111e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9111e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note This record is a container for the individual set item records, which contain the emissions factors for the different fuel types. See [Create an Other Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_set_item.htm&release=264.0.0&type=5 "Create a record for individual emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.").

1. From the App Launcher, find and select **Other Lifecycle Emission Factor Set Items**.
2. Click **New**.
3. To associate a fuel type with this emissions factor record, select a fuel type.
4. To associate the emissions factor set item with a parent emissions factor set, enter a value for parent emissions factor.
5. Enter the well-to-tank emissions factors for methane (CH4), nitrous oxide (N2O), and carbon dioxide (CO2) gasses emitted during the extraction, production, processing, and transportation of the fuel to make it ready to use, and then select the related emissions factor units. It excludes emissions during the use of the fuel.
6. Enter the transmission and distribution emissions factors for the amount of methane (CH4), nitrous oxide (N2O), and carbon dioxide (CO2) gasses released into the atmosphere for each unit of electricity transmitted and distributed, and then select the related emissions factor units.
7. Enter the well-to-tank transmission and distribution emissions factors for the amount of methane (CH4), nitrous oxide (N2O), and carbon dioxide (CO2) gasses emitted during production, transportation and distribution of a fuel, and then select the related emissions factor units.
8. Save your changes.