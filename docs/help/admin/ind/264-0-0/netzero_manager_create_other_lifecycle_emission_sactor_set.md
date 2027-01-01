---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 186bfdc219bd8b944c25a297b3fcd8e14663ce5059c85b78e7d1ab0d3266fc3c
title: Create an Other Lifecycle Emission Factor Set Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_other_lifecycle_emission_sactor_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43bb8288de53ab80b2a7c99bd282fdd41202d26f3cc6065d162cb46244f7bf99
description: Create a record for a collection of emissions factors to calculate emissions throughout the fuel lifecycle, from extraction to end-of-life.
products:
  - Net Zero
release: "264"
---
# Create an Other Lifecycle Emission Factor Set Record

Create a record for a collection of emissions factors to calculate emissions throughout the fuel lifecycle, from extraction to end-of-life.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17504e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17504e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17504e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note This record is a container for the individual set item records, which contain the emissions factors for the different fuel types. See [Create an Other Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_set_item.htm&release=264.0.0&type=5 "Create a record for individual emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.").

1. From the App Launcher, find and select **Other Lifecycle Emission Factor Sets**.
2. Click **New**.
3. Enter a record name.
4. Select the year when the reference data for the emissions factor was most recently updated.
5. Select the source of the emissions factor reference data.
6. Enter the value that's used to convert the CH4 emissions into their equivalent CO2 emissions.
7. Enter the value that's used to convert the N2O emissions into their equivalent CO2 emissions.
8. Save your changes.

- **[Create an Other Lifecycle Emission Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set_item.htm&release=264.0.0&type=5)**  
    Create a record for an emissions factor for a fuel to calculate emissions throughout its lifecycle, from extraction to end-of-life.