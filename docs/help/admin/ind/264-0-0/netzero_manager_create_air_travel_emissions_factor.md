---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f092fc7ab9538e1e32f68df5fc72c971a7655f81552f7bc120d19e692d44263
title: Create an Air Travel Emissions Factor Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_air_travel_emissions_factor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_air_travel_emissions_factor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6ab53867caacb9aa09ee5e7e68ed9970d1785237c8097a4ed2103d0d302bf3d
description: Create a record for the emissions factors for scope 3 commercial air travel.
products:
  - Net Zero
release: "264"
---
# Create an Air Travel Emissions Factor Record

Create a record for the emissions factors for scope 3 commercial air travel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23868e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23868e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23868e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Air Travel Emissions Factors, click **New**.
2. Enter a record name.
3. Enter an emissions factor data source.
4. Select the year in which the reference data for the emissions factor was most recently updated.
5. Enter the maximum distance of a short-haul flight.
6. Enter the maximum distance of a medium-haul flight.
7. Enter the minimum distance for a long-haul flight that’s adjusted according to the short-haul or medium-haul distances.
8. Select a distance unit.
9. Enter the CO2, CH4 and N2O emissions values for the air travel factors per passenger kilometer or mile.
10. Save your changes.