---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ef6bf3cd991140fe19c93c8ed9760a3fbd2287f35ed658768a4b75351ec86b4
title: Clone a Rebate Program and Rebate Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_clone_rebate_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_clone_rebate_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db54f0057daba69ec8dafeca49101483f8642953ae3767b1d695416716d7f5a1
description: Use the Clone and Clone with Related actions on Rebate Program and Program Rebate Type records to copy a record along with their related records.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Clone a Rebate Program and Rebate Types

Use the Clone and Clone with Related actions on Rebate Program and Program Rebate Type records to copy a record along with their related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39458e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e63 ">To clone a rebate program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e63 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher search, enter Rebate Programs or Rebate Type, and then select **Rebate Programs** or **Rebate Type**.
2. From the Quick Actions Menu, select one of these fields and values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39458e124">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39458e127">Clone</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39458e130">Clone with Related</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e124 ">Rebate Program</td>

                <td data-label="Clone" class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e127 ">Copy the Rebate Program record.</td>

                <td data-label="Clone with Related" class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e130 ">
                  <p>Copy the Rebate Program record with the option to copy the following related
                    records:</p>
                  <ul>
                    <li>Program Rebate Type</li>

                  </ul>
                  <ul>
                    <li>Program Rebate Type Filter</li>

                    <li>Program Rebate Type Benefit</li>

                    <li>Program Rebate Type Benefit Mapping</li>

                  </ul>
                  <ul>
                    <li>Rebate Program Payout Period</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e124 ">Rebate Type</td>

                <td data-label="Clone" class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e127 ">Copy the Program Rebate Type record.</td>

                <td data-label="Clone with Related" class="slds-cell-wrap" style="vertical-align:top;" headers="d39458e130 ">
                  <p>Copy the Program Rebate Type record with the option to copy the following
                    related records:</p>
                  <ul>
                    <li>Program Rebate Type Benefit</li>

                    <li>Program Rebate Type Benefit Mapping</li>

                    <li>Program Rebate Type Filter</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. Update other details as required, and click **Save**.

#### See Also

- [Create a Rebate Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_rebate_program.htm&release=264.0.0&type=5 "Create a rebate program to offer incentives to your partners when they meet agreed-upon targets. Specify the details of the program such as its duration, payout period frequency, and program description.")
- [Create Rebate Types for a Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_rebate_types.htm&release=264.0.0&type=5 "Define rebate types to specify the incentive structure within a rebate program. A rebate program can include multiple rebate types, each representing a different strategy, such as volume, revenue, or growth. To configure a rebate type, create a Program Rebate Type record. Define the calculation logic, eligibility, benefit thresholds, and product associations to determine how rebates are calculated and paid out.")
- [Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5 "This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.")