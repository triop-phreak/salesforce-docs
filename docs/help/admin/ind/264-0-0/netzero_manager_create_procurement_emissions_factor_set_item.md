---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 408f490729236789798ecc9fbbad05c42450ca81ba0240bf716f6e7848745e82
title: Create a Procurement Emissions Factor Set Item Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_procurement_emissions_factor_set_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_emissions_factor_set_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6070e214c931196b51948db6f47fd7e9c141314db999a42e1bf991880487872d
description: Create a record for all the emissions factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO2e).
products:
  - Net Zero
release: "264"
---
# Create a Procurement Emissions Factor Set Item Record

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21881e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e75 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Procurement Emissions Factor Set Items, click **New**.
2. Enter a record name.
3. To associate this record with a parent procurement emissions factor, enter a value in Procurement Emissions Factor Set.
4. To adjust the amount spent based on the inflation rate, enter a value in Total Scope 3 Emissions per Million Spent (tCO2e).
5. Select a scope 3 GHG category.
6. Enter information for any optional fields.
7. Save your changes.