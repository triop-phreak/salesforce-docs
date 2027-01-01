---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5125f25be962d9accb1b5f2e72e442dc4529c2e410f13749126ee1bcb033a29c
title: Create Rebate Types Using Program Rebate Type Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_rebate_types_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_rebate_types_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f7160634a484823d481d9e38110f38e7c18e8605ed423edcf90da681a766f65
description: Create and configure rebate types directly from a rebate program record to define incentive structures, eligibility criteria, and accrual calculation logic.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Rebate Types Using Program Rebate Type Records

Create and configure rebate types directly from a rebate program record to define incentive structures, eligibility criteria, and accrual calculation logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37746e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37746e72 ">To create rebate types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37746e72 ">Read and Edit access on Program Rebate Type</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rebate Programs**.
2. Select a rebate program.
3. Click the **Related** tab.
4. In the Program Rebate Types related list, click **New**.
5. Enter the details. See [Rebate Type Fields](https://help.salesforce.com/s/articleView?id=xcloud.rebates_adv_rebate_type_fields.htm&type=5&language=en_US)
6. Save your changes.

After you create the rebate type, define the specific payout thresholds in the Benefits related list. See [Create Benefits for a Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_benefits.htm&type=5&language=en_US).

- **[Common Rebate Type Configurations](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_common_rebate_type_configs.htm&release=264.0.0&type=5)**  
    Use different rebate types to reward members based on sales volume, revenue targets, or growth.
- **[Rebate Type Fields](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_rebate_type_fields.htm&release=264.0.0&type=5)**  
    Review the fields in a Program Rebate Type record and understand how they work together to create an incentive structure. You can create a rebate type from the Related tab of a Rebate Program record.