---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7af7cd89c39f3b42ee73f44b129555e0bed46d85d1403bfc1fd2bf35bd6218c0
title: Create an Electricity Emissions Factor Set Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_electricity_emissions_factor_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_electricity_emissions_factor_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bbbc2981cb40eeaff8b443b51bf2f57bf14035ed3e2aeba2168401094052fd8
description: Create a record for each factor that you use to convert electricity usage into estimating carbon dioxide equivalent (CO2e), carbon dioxide (CO2), methane (CH4), and nitrous oxide (N2O) emissions values.
products:
  - Net Zero
release: "264"
---
# Create an Electricity Emissions Factor Set Record

Create a record for each factor that you use to convert electricity usage into estimating carbon dioxide equivalent (CO2e), carbon dioxide (CO2), methane (CH4), and nitrous oxide (N2O) emissions values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27663e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27663e84 ">To enter and modify emissions factors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27663e84 ">
              <p><span>Net Zero Cloud</span> Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Net Zero Cloud</span> Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Electricity Emissions Factor Sets**.
2. Click **New**.
3. Enter a record name.
4. Enter the other emissions factor set record containing global warming potential values for CH4 and N2O.
5. Select the date when the publishing authority revises the electricity grid reference data for the emissions factors record.
6. Select whether the electricity emissions factor is location-based, market-based, or both.
    
    1. For a location-based emissions factor, enter the factors for the CO2e, CO2, CH4, and N2O emissions rates.
    2. For a market-based emissions factor, select the type of data source for the conversion factor and enter the factors for the CO2e, CO2, CH4, and N2O emissions rates. If this is a supplier or utility-provided market-based emissions factor, enter the market-based electricity supplier that is associated with this electricity emissions factor.
    
    If you enter the CO2, CH4, and N2O emissions rates, Net Zero Cloud calculates the CO2e emissions rate.
7. In the Location-Based Grid Mix Data and Market-Based Factors section, enter the breakdown of electricity sources by fuel type (grid mixes).
8. Save your changes.

#### See Also

- [Location and Market-Based Electricity Emissions Factor Assignment](https://netzero.salesforce.com/s/product/detail/01tPD000002bcmjYAA)