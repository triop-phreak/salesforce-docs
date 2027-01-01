---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3c80e4475e2d064c90b814293a8b9ca32132536f9da016d480b245208e84133
title: Create a Waste Disposal Emissions Factor Set Item Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_waste_disposal_emissions_factor_set_item_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_waste_disposal_emissions_factor_set_item_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b931bfb299d6ab633c9630475e8ccae6ab2e49cff09d680a5fe36349bc3acc4e
description: Create a record for all the emissions factors for scope 3 waste handling based on the waste type and the disposal type.
products:
  - Net Zero
release: "264"
---
# Create a Waste Disposal Emissions Factor Set Item Record

Create a record for all the emissions factors for scope 3 waste handling based on the waste type and the disposal type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17840e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17840e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17840e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Waste Disposal Emissions Factor Set Items, click **New**.
2. Enter a record name.
3. To associate this record with a parent waste disposal emissions factor, enter a value in Parent Emissions Factor.
4. Select a waste type and a disposal type.
5. Enter an emissions factor value and its unit to convert waste quantity into the corresponding emissions.
6. Save your changes.