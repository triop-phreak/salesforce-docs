---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa5cc6f87d0c52e404cf55e6a06225e4e3e8cbc6c37f7e1af9371385244a2169
title: Define Eligibility for a Rebate Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_program_rebate_type_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_program_rebate_type_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aa79973888fc948af0a5c70ff2235a8313e0f90dba2ff73be762110c586f414
description: Filter transaction journal records applicable for a rebate type by defining eligibility rules. Based on the eligibility criteria, a member’s transaction records are considered or discarded for payout calculations.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Define Eligibility for a Rebate Type

Filter transaction journal records applicable for a rebate type by defining eligibility rules. Based on the eligibility criteria, a member’s transaction records are considered or discarded for payout calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4272e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4272e63 ">To define eligibility criteria for a Program Rebate Type record</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4272e63 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Open the Rebate Type record you want to define the eligibility for.
2. On the header, click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/user_rebates_add_member_list_to_program.png), and select **Define Eligibility**.
3. Select one of the following values from the picklist Select Records When:
    - **Field**: The field used as a parameter for filtering journal records. For example, City. The In and Not In operators aren’t supported.
    - **Operator**: The operator decides how records are filtered. For example, Not Equals.
    - **Value**: The value based on which records are filtered. For example, Los Angeles. The eligibility criteria is case-sensitive.
4. Optionally, click **Add Condition** to add more conditions.
5. Save the record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note You can modify the eligibility criteria even after payouts are generated for a rebate type. The next run of the scheduled flow to calculate the payouts uses the updated eligibility definition.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

A company wants to ensure that a rebate type is offered to partners in the APAC and AMER regions. First, create a custom field of type picklist called **Region** on Transaction Journal and add the picklist values, **APAC** and **AMER**.

Then, define the eligibility for the Rebate Type record as follows.

- In the Select Records When field, select **Any condition is met (OR)**.
- Add a Condition:
    - Field: **Region**
    - Operator: **Equals**
    - Value: **APAC**
- Add another Condition:
    - Field: **Region**
    - Operator: **Equals**
    - Value: **AMER**

#### See Also

- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")
- [Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5 "This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.")
- [Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5 "Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.")