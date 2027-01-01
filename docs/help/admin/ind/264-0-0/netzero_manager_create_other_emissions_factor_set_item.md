---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1e54bc32af4d7259ba6084900be797ae00918f85c8568740ffc0d674e00bf8f
title: Create an Other Emissions Factor Set Item Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_other_emissions_factor_set_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_set_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a49d5211be51d3b2cf9e3da7f547e68065b0acb582c14ff08f81d84ca53ff50f
description: Create a record for individual emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.
products:
  - Net Zero
release: "264"
---
# Create an Other Emissions Factor Set Item Record

Create a record for individual emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21506e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21506e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21506e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Other Emissions Factor Set Items, click **New**.
2. To associate a fuel type with this emissions factor record, select a fuel type.
3. To associate the emissions factor set item with a parent emissions factor set, enter a value for parent emissions factor.
4. Enter the calorie value of the fuel source.
5. Enter the supplied CO2 emissions factor provided by the vendor to override the CO2e emissions factor that’s calculated using the CO2, CH4, and N2O emissions values.
6. Enter the CH4 emissions factor value for the petroleum fuel sources, and then select the related emissions factor unit.
7. Enter the CO2 emissions factor for petroleum fuel sources, and then select the related emissions factor unit.
8. Enter the N2O emissions factor for petroleum fuel sources, and then select the related emissions factor unit.
9. Save your changes.