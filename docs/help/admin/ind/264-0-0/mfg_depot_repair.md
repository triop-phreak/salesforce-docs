---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0d25c2df4e2b6d591f1b5260b72c954c8fd1d831c7f4fb1cb7ffe1b714aed59
title: Set Up Depot Repair in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_depot_repair.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_depot_repair.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ea5af2a09ad89717692bfa4a7d446a49125231dd1741e1aeda98c7a9249ddcb
description: Depot Repair simplifies the repair of damaged products or parts returned to service depots. Depot managers create work orders from return order line items with prefilled data, and structured workflows track repairs across depots.
products:
  - Manufacturing
release: "264"
---
# Set Up Depot Repair in Manufacturing Cloud

Depot Repair simplifies the repair of damaged products or parts returned to service depots. Depot managers create work orders from return order line items with prefilled data, and structured workflows track repairs across depots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41352e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41352e72 ">To set up Depot Repair:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41352e72 ">Service Part Return Management and Stage Management Design User permission sets AND Manage Users AND Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41352e72 ">To create depot repair work orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41352e72 ">Service Part Return Management, Context Service Runtime, and Stage Management User permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** Customers send failed hydraulic pumps to a regional depot. The depot manager creates repair work orders directly from the return order line items and tracks each pump through inspection, repair, and return.

1. Assign the permission sets to admins and depot managers.
    
    See [Depot Repair Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_permission_sets.htm&type=5&language=en_US).
2. Turn on Asset Service Lifecycle Management and Context Definitions, and set the Return Order Line Items related list on the Return Order page to an enhanced list.
    
    See [Prerequisites for Depot Repair](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_prerequisities.htm&type=5&language=en_US).
3. (Optional) To track repair stages, configure a stage definition in Stage Management.
    
    See [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Depot Repair](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_parent.htm&type=5&language=en_US)
- [Depot Repair Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_workflow.htm&type=5&language=en_US)
- [Create a Depot Repair Request](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_request.htm&type=5&language=en_US)