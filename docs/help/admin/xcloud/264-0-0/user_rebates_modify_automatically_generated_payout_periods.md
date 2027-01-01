---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59b6fa8d068ab514dd49e121030417aaed26d0af3275d2014ab2ffeb188b203a
title: Modify Automatically Generated Payout Periods (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_modify_automatically_generated_payout_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_modify_automatically_generated_payout_periods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a99fad322b4f9e4eff10dc2f3c9be3c7e10d532c040b635f5dd337ae4ff6a01
description: In this example, we show you how to manually edit an automatically generated payout period.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Modify Automatically Generated Payout Periods (Example)

In this example, we show you how to manually edit an automatically generated payout period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

The New Partner Relationships rebate program starts on January 1, 2022, and ends on December 31, 2022. The payout frequency is Monthly. Click **Generate Payout Periods** to automatically generate 12 monthly periods.

Here are the periods generated automatically.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42635e80">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42635e83">Start Date</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42635e86">End Date</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">
              <p style="margin-bottom:0;">January FY 2022</p>
            </td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">January 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">January 31, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">February FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">February 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">February 28, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">March FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">March 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">March 31, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">April FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">April 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">April 30, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">May FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">May 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">May 31, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">June FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">June 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">June 30, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">July FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">July 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">July 31, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">August FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">August 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">August 31, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">September FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">September 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">September 30, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">October FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">October 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">October 31, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">November FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">November 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">November 30, 2022</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e80 ">December FY 2022</td>

            <td data-label="Start Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e83 ">December 1, 2022</td>

            <td data-label="End Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d42635e86 ">December 31, 2022</td>

          </tr>
        </tbody>
      </table>

The company wants to modify the last payout period. The final payout period must start on December 1 but end on December 15, not December 31. The business operations shut down during the holiday season at the end of the year.

First, click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/user_rebates_add_member_list_to_program.png) on the December FY 2022 payout period, and click **Delete**.

Next, click **New** on the Payout Periods related list of the rebate program record, and provide the following details:

- Name: Holiday Month FY 2022
- Start Date: **December 1, 2022**
- End Date: **December 15, 2022**

Alternatively, edit the dates for the December FY 2022 payout period directly.

#### See Also

- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")
- [View Program Member Payout Details](https://help.salesforce.com/s/articleView?id=xcloud.users_rebates_program_member_payout.htm&release=264.0.0&type=5 "After an admin configures the payout calculation schedule, payouts are calculated and created as Rebate Program Member Payout records. Rebate payouts are created in the Program Rebate Type Payout Source, Program Rebate Type Payout, and the Rebate Program Member Payout objects. Program managers can also view the payout details in the Member Payouts related list of Rebate Program Payout Period records.")
- [Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5 "This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.")