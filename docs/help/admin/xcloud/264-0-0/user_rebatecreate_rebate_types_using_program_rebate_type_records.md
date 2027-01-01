---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0698bd03207b7f7994a31a96959464c620019f6ee6280cf5de24f72561188419
title: Create Rebate Types Using Program Rebate Type Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebatecreate_rebate_types_using_program_rebate_type_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebatecreate_rebate_types_using_program_rebate_type_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f9483c24bd50201c09741f6417439967bc61d6f2341f67a03797a8cf284e3dd
description: Create and configure rebate types directly from a rebate program record to define incentive structures, eligibility criteria, and payout logic.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Rebate Types Using Program Rebate Type Records

Create and configure rebate types directly from a rebate program record to define incentive structures, eligibility criteria, and payout logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Rebate Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34167e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e72 ">To create rebate types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34167e72 ">Read and Edit access on <strong>Program Rebate Type</strong></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rebate Programs**.
2. Select a rebate program.
3. Click the **Related** tab.
4. In the Program Rebate Types related list, click **New**.
5. Enter the basic details, including **Name**, **Status**, **Calculation Type**, and **Measure Type**.
6. Select or configure a **Calculation Definition**. Specify the calculation details:
    
    - **Measure Field**
    - **Benefit Qualifier Field**
    - **Calculation Method** (Retrospective or Stepped)
7. (Optional) To limit applicable products, select a **Product Filter Type** and add products.
8. Save your changes.

After you create the rebate type, define the specific payout thresholds in the Benefits related list. See [Create Benefits for a Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_benefits.htm&release=264.0.0&type=5 "Add benefits to a rebate type to define qualifying ranges and benefit values for each range. View and edit benefits from the Benefits tab on a Rebate Type record.").

- **[Common Rebate Type Configurations](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_common_rebate_types.htm&release=264.0.0&type=5)**  
    Use different rebate types to reward members based on sales volume, revenue targets, or growth.
- **[How Do the Fields Work Together in a Rebate Type?](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_program_rebate_type.htm&release=264.0.0&type=5)**  
    Review the fields in a Program Rebate Type record and understand how they work together to create an incentive structure. You can create a rebate type from the Related tab of a Rebate Program record.