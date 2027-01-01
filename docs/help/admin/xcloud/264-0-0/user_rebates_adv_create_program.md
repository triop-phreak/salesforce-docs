---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e23835b0473149924c17b5ce509967631c1a2d4288f998fc0d6275e806763efa
title: Create an Advanced Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef3edb6076e219945a3eb6abde4b9d4326a7de65976c6d53875deda91f04c2eb
description: Create a rebate program to offer incentives to your partners when they meet agreed-upon targets. Specify the details of the program such as its duration, accrual period frequency, payout frequency, and program description.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create an Advanced Rebate Program

Create a rebate program to offer incentives to your partners when they meet agreed-upon targets. Specify the details of the program such as its duration, accrual period frequency, payout frequency, and program description.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26173e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e63 ">To create a Rebate Program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e63 ">Rebate and Accrual Management Advanced Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Ensure that all required fields have been added to the Rebate Program page layout.

1. From the App Launcher, find and select **Rebate Programs**.
2. Click **New**.
3. Provide values for the following fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26173e128">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26173e131">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">Name of the program.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">
                  <p>Status of the program. </p><a name="user_rebates_adv_create_program__ul_pvk_r5x_xjc"><!-- --></a>
                  <ul id="user_rebates_adv_create_program__ul_pvk_r5x_xjc">
                    <li>Draft</li>

                    <li>Active</li>

                    <li>Inactive. </li>

                  </ul>
                  <p style="margin-bottom:0;">A program is created in Draft status. To calculate payouts, set the program
                    status to Active.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Start Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">Start date of the program. Transactions with an activity date before the
                  start date aren't considered for accrual calculations.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">End Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">End date of the program. Transactions with an activity date after the end
                  date aren't considered for accrual calculations.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Frequency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">
                  <p>Defines how often the actual payout calculations occur. </p><a name="user_rebates_adv_create_program__ul_ncj_55x_xjc"><!-- --></a>
                  <ul id="user_rebates_adv_create_program__ul_ncj_55x_xjc">
                    <li>Monthly: Payouts are generated at the end of each month. </li>

                    <li>Quarterly: Payouts are generated at the end of each quarter. </li>

                    <li>Biannually: Payouts are generated every six months. </li>

                    <li>Annually: Payouts are generated at the end of a year. </li>

                    <li>Program Start and End Date: Payouts are generated at the end of the
                      program duration. </li>

                    <li>Custom Periods: Payouts are generated based on the manual cadence defined
                      by the user. </li>

                  </ul>
                  <p style="margin-bottom:0;">Set this to define the payout settlement cadence, which can differ from the
                    Accrual Frequency.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Payout Calculation Days</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">
                  <p>The number of days after the payout period's end date when the payout is
                    settled. The application calculates payouts at regular intervals between the
                    period's start date and payout calculation date. Calculations for a period stop
                    on its payout calculation date. </p>
                  <p style="margin-bottom:0;">This field is not applicable for accrual-only
                    programs.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Transaction Grace Days</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">
                  <p>The number of days beyond a period's end date until when members can submit
                    transactions. The value must be less than the calculation days. </p>
                  <p style="margin-bottom:0;">This field is
                    not applicable for accrual-only programs.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Program Reference Number</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">Optionally, specify a reference number. For a ship and debit program,
                  members can submit claims against this reference number.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Accrual Frequency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">
                  <p>The frequency for calculating accrual periods. Use this field if you want
                    to run accrual calculations and payout schedules on different cycles.</p><a name="user_rebates_adv_create_program__ul_b5b_bvx_xjc"><!-- --></a>
                  <ul id="user_rebates_adv_create_program__ul_b5b_bvx_xjc">
                    <li>Weekly: Accruals are generated at the end of each week. </li>

                    <li>Monthly: Accruals are generated at the end of each month. </li>

                    <li>Quarterly: Accruals are generated at the end of each quarter. </li>

                    <li>Biannually: Accruals are generated every six months. </li>

                    <li>Annually: Accruals are generated at the end of a year. </li>

                    <li>Program Start and End Date: Accruals are generated at the end of the
                      program duration. </li>

                    <li>Custom Periods: Accruals are generated based on the manual cadence defined
                      by the user.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Execution Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">
                  <p>Set the Execution Type to Advanced to create an Advanced Rebate Program.
                  </p>
                  <p style="margin-bottom:0;">After you set the Execution Type, you can't change it.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Link to Program Details</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">Optionally, add a link to the program details and share it with members
                  using the Experience Cloud site.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e128 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26173e131 ">Optionally, describe the program.</td>

              </tr>
            </tbody>
          </table>
    
    To decouple settlement from liability recognition, set a different Accrual Frequency and Frequency (payout). For example, set Accrual Frequency to Monthly and Frequency to Quarterly to recognize liabilities monthly but settle payouts quarterly. You can trace each calculated accrual or payout back to its source transactions using Data Cloud related lists.
4. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

A company creates a rebate program, New Partner Relationships Program, for their new partners. The program runs from January 1, 2026, to December 31, 2026, and accruals are calculated monthly. All eligible transactions in a month qualify for accruals. Five days after the end of each month, accruals are calculated for the previous month's transactions.