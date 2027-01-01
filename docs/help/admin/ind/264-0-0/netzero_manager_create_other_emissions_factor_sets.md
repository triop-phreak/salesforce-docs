---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0451a38b37a0148ae2b60849718b1a736c58207ab6402d5ff8f0664bd3a131d
title: Create an Other Emissions Factor Set Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_other_emissions_factor_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c1dc43ff7be05b12682720d5d364cda74efe7d378f5803d26298c28d8f54961
description: Create a record for all the emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.
products:
  - Net Zero
release: "264"
---
# Create an Other Emissions Factor Set Record

Create a record for all the emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4196e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4196e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4196e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note This record is a container for the individual set item records, which contain the emissions factors for the different fuel types. See [Create an Other Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_set_item.htm&release=264.0.0&type=5 "Create a record for individual emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.").

1. From Other Emissions Factor Sets, click **New**.
2. Enter a record name.
3. Enter the potential global warming values for CH4 and N2O.
4. Enter the annual average refrigerant leakage rate value in kg/sqft for the occupied building space.
    
    - This value is used to estimate the refrigerant consumption in the office space.
    - This value is calculated when you enter the refrigerant leakage rate value in kg/m2 value.
    - This value overrides the refrigerant leakage rate value for kg/m2 if you enter both values.
5. To indicate the leakage rate of the refrigerant that is used for cooling the data center's computing equipment, enter a value for **Data Center Refrigerant Leakage Rate (kg/IT kWh)**.
6. Enter information for any optional fields.
7. Save your changes.

- **[Create an Other Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_set_item.htm&release=264.0.0&type=5)**  
    Create a record for individual emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.