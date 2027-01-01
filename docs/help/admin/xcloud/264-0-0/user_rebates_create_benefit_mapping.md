---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5962854e35d8a04134a073a62f36b0f4697830c9017182e7fa573a6eea3ee89
title: Add Mappings to Vary Benefits by Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_create_benefit_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_benefit_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b83d4b939d66fa0b4c5d21f6a0943fc111e3200252502808100993d7010f8f8
description: Create qualifying criteria for your benefits to differentiate them by product category, region, and other business-specific dimensions. To introduce the criteria into the benefit structure, map similar fields in the Program Rebate Type Benefit and the Rebate Member Product Aggregate objects.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add Mappings to Vary Benefits by Criteria

Create qualifying criteria for your benefits to differentiate them by product category, region, and other business-specific dimensions. To introduce the criteria into the benefit structure, map similar fields in the Program Rebate Type Benefit and the Rebate Member Product Aggregate objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14559e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14559e66 ">To create a Program Rebate Type Benefit Mapping</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14559e66 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Open the record of the rebate program that you want to activate, and select the **Benefit Mappings** related list on the Related tab. Or from App Launcher search, enter Program Rebate Type Benefit Mappings, and then select **Program Rebate Type Benefit Mappings**.
2. Click **New**.
3. Provide these details, and then save your changes.
    
     
    | Field | Value |
    | --- | --- |
    | Program Rebate Type | Name of the rebate type for which you create a mapping. When you create benefit mappings from the Related tab of a rebate type, this value defaults to the current rebate type. |
    | Aggregate Field | Field on the Rebate Member Product Aggregate object or any other custom aggregation object. |
    | Benefit Field | Field on the Program Rebate Type Benefit object. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note You can add up to ten benefit mappings for a rebate type.

#### See Also

- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")
- [Refine Rebates and Incentives with Benefit Mappings](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_refine_rebates_and_incentives.htm&release=264.0.0&type=5 "Use benefit mappings to create benefits for a rebate program that vary by additional criteria such as product category, partner territory, member enrollment status, and industry segment. For example, a volume-based rebate type can have benefits in which the rebate amount varies by product category for the same benefit tier.")
- [Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5 "This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.")