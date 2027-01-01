---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b7128865946270ac98cdd838e5f572c6821c67e2dec3077bcf1fc710f69bfd3
title: How to Override the Default Scope Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_to_override_default_scope_allocation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_to_override_default_scope_allocation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d889dc040af64c37124d8798f4a17c7a8cde54f7d92206b90417a2c0b3eeae1
description: For each energy consumption record, a default scope is allocated for the emissions based on the fuel type and asset ownership for stationary assets.
products:
  - Net Zero
release: "264"
---
# How to Override the Default Scope Allocation

For each energy consumption record, a default scope is allocated for the emissions based on the fuel type and asset ownership for stationary assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14853e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14853e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14853e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

The asset ownership is determined by the Company-Owned Asset checkbox on an asset’s record. By default, here’s how the scope is allocated based on the Greenhouse Gas Protocol guidance.

| Fuel | Company-Owned Asset = Yes | Company-Owned Asset = No |
| --- | --- | --- |
| Electricity | Scope 2 | Scope 3 Upstream Leased Assets |
| City Gas | Scope 1 | Scope 3 Upstream Leased Assets |
| Cooling | Scope 2 | Scope 3 Upstream Leased Assets |
| Diesel | Scope 1 | Scope 3 Upstream Leased Assets |
| Fuel Oil | Scope 1 | Scope 3 Upstream Leased Assets |
| Heat | Scope 2 | Scope 3 Upstream Leased Assets |
| Heavy Oil | Scope 1 | Scope 3 Upstream Leased Assets |
| Kerosene | Scope 1 | Scope 3 Upstream Leased Assets |
| Light Oil | Scope 1 | Scope 3 Upstream Leased Assets |
| Liquid Natural Gas | Scope 1 | Scope 3 Upstream Leased Assets |
| Natural Gas | Scope 1 | Scope 3 Upstream Leased Assets |
| Propane | Scope 1 | Scope 3 Upstream Leased Assets |
| Refrigerant | Scope 1 | Scope 3 Upstream Leased Assets |
| Steam | Scope 2 | Scope 3 Upstream Leased Assets |

When you need to override the default scope allocation on a fuel-by-fuel basis for a specific asset source, you can create a new Carbon Emissions Scope Allocation record and assign the record to your asset. In the Carbon Emissions Scope Allocation record you can specify the scope to which the emissions from each fuel is allocated. For each energy use record associated with this asset, Net Zero Cloud allocates the specified fuel to the scope that you’ve specified.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note If you set the scope allocation after creating the energy use records, you must recalculate the energy use records.

To create a Carbon Emissions Scope Allocation record:

1. From Carbon Emissions Scope Allocations, click **New**.
2. Enter a name for the record.
3. Save your changes.
4. From the Related tab, in the Carbon Emissions Scope Allocation Values section, click **New**.
5. In the Carbon Emissions Scope Allocation Values dialog, select the fuel type.
6. To allocate the fuel type to a scope, select the fuel type allocation value.
7. Save your changes.