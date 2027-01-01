---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91c4758ab11f432518ac7be31809ddec414802f10e3a5d584fd99d82cbe9cbd2
title: Create Rebate Types for a Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_create_rebate_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_rebate_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 235e265999b3ef3dd927611c1494dabca222e9847e343364c8f403eaaedaf63f
description: Define rebate types to specify the incentive structure within a rebate program. A rebate program can include multiple rebate types, each representing a different strategy, such as volume, revenue, or growth. To configure a rebate type, create a Program Rebate Type record. Define the calculation logic, eligibility, benefit thresholds, and product associations to determine how rebates are calculated and paid out.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Rebate Types for a Program

Define rebate types to specify the incentive structure within a rebate program. A rebate program can include multiple rebate types, each representing a different strategy, such as volume, revenue, or growth. To configure a rebate type, create a Program Rebate Type record. Define the calculation logic, eligibility, benefit thresholds, and product associations to determine how rebates are calculated and paid out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Rebate Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20856e71">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20856e71 ">To create rebate types:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20856e71 ">Read and Edit access on <strong>Program Rebate Type</strong></td>

        </tr>
      </tbody>
    </table>

- **[Create Rebate Types Using Program Rebate Type Records](https://help.salesforce.com/s/articleView?id=xcloud.user_rebatecreate_rebate_types_using_program_rebate_type_records.htm&release=264.0.0&type=5)**  
    Create and configure rebate types directly from a rebate program record to define incentive structures, eligibility criteria, and payout logic.
- **[Create Program Rebate Types Using APIs](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_create_rebate_types_api.htm&release=264.0.0&type=5)**  
    You can create program rebate types for migration and integration purposes by using APIs that are available with Rebate Management. However, to define the eligibility criteria for rebate types that are created by using APIs, ensure that you complete these additional steps.