---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15e8fcfb8be3bcc4bbe05b359063a4ac323c97efd06549298630f42a927b65f6
title: Create a Waste Disposal Emissions Factor Set Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_waste_disposal_emissions_factor_set_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_waste_disposal_emissions_factor_set_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b5513f2d3a6dc6794450c0eb4ab21ba4b7c55b83cae3cf98757c4166d6c2d3e
description: Create a record for the emissions factors for scope 3 waste handling.
products:
  - Net Zero
release: "264"
---
# Create a Waste Disposal Emissions Factor Set Record

Create a record for the emissions factors for scope 3 waste handling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13582e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13582e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13582e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note This record is a container for the individual set item records, which contain the waste disposal emissions factors for scope 3 waste handling based on the waste type and the disposal type. See [Create a Waste Disposal Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_waste_disposal_emissions_factor_set_item_record.htm&release=264.0.0&type=5 "Create a record for all the emissions factors for scope 3 waste handling based on the waste type and the disposal type.").

1. From Waste Disposal Emissions Factor Sets, click **New**.
2. Enter a record name.
3. Enter an emissions factor data source.
4. Select the year in which the reference data for the emissions factor was most recently updated.
5. Save your changes.

- **[Create a Waste Disposal Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_waste_disposal_emissions_factor_set_item_record.htm&release=264.0.0&type=5)**  
    Create a record for all the emissions factors for scope 3 waste handling based on the waste type and the disposal type.