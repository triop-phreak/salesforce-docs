---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 909045fdc44d56fdc84a80f0530e56da18e417f8a482b3c321a6a671caaebe72
title: Create an Electricity Lifecycle Emissions Factor Set Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_electricity_lifecycle_emissions_factor_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_electricity_lifecycle_emissions_factor_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7aa9c9b002987b3732476244c410fa712b18f4506607d8e536fcfe3b84e9719
description: Create a record for each factor you use to calculate greenhouse gas emissions throughout the lifecycle of electricity. It includes emissions from the production of electricity and losses during the transmission and distribution of each kilowatt hour (kWh) of electricity.
products:
  - Net Zero
release: "264"
---
# Create an Electricity Lifecycle Emissions Factor Set Record

Create a record for each factor you use to calculate greenhouse gas emissions throughout the lifecycle of electricity. It includes emissions from the production of electricity and losses during the transmission and distribution of each kilowatt hour (kWh) of electricity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47840e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47840e72 ">To enter and modify emissions factors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47840e72 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Electricity Lifecycle Emission Factor Sets**.
2. Click **New**.
3. Enter a record name.
4. Select the country where the electricity emissions factor set is valid.
5. Select the date when the publishing authority revises the electricity lifecycle emissions factor data for the emissions factors record.
6. Select the year when the reference data for the emissions factor was most recently updated.
7. Select the source of the emissions factor reference data.
8. Enter the emissions factor for the greenhouse gas (GHG) emissions related to producing electricity from fuels, and then select the related emissions factor unit. This excludes direct emissions from burning the fuel
9. Enter the emissions factor for the greenhouse gas (GHG) emissions related to all stages of electricity production and distribution, from fuel extraction to end-use, and then select the related emissions factor unit. This includes loss of electricity during transmission and distribution of electricity.
10. Save your changes.