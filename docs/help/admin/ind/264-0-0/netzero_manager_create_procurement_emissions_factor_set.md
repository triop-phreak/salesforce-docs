---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e6526b35c97baaf220c4b9cc0acee23386f89d77d6cdda4a7e5836320b8ab2
title: Create a Procurement Emissions Factor Set Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_procurement_emissions_factor_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_emissions_factor_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b63356e43a0867d2f704aa85ee9935726e4d57040a739d5fec7b26b17f51dab
description: Create a record for all the emissions factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO2e).
products:
  - Net Zero
release: "264"
---
# Create a Procurement Emissions Factor Set Record

Create a record for all the emissions factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO2e).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34016e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34016e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34016e75 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note This record is a container for the individual set item records, which contain the procurement emissions factors. See [Create a Procurement Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_emissions_factor_set_item.htm&release=264.0.0&type=5 "Create a record for all the emissions factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO2e).").

1. From Procurement Emissions Factor Sets, click **New**.
2. Enter a record name.
3. Select the year in which the reference data for the emissions factor was most recently updated. The year is used to adjust emissions factor rates for inflation.
4. Select a currency code.
5. To indicate that you’ve entered all the required values, select **Complete**.
6. Save your changes.

- **[Create a Procurement Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_emissions_factor_set_item.htm&release=264.0.0&type=5)**  
    Create a record for all the emissions factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO2e).