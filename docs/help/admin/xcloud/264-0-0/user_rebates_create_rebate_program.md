---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 423754580e80767475ff4ffbec1f46e699af63e5dff7b467fdf74e927d446306
title: Create a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_create_rebate_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_rebate_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 197b30df09eaf71a88bbf6c0188c0bbfcb7a339874051796ef71b4b7da0414d9
description: Create a rebate program to offer incentives to your partners when they meet agreed-upon targets. Specify the details of the program such as its duration, payout period frequency, and program description.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create a Rebate Program

Create a rebate program to offer incentives to your partners when they meet agreed-upon targets. Specify the details of the program such as its duration, payout period frequency, and program description.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10272e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e63 ">To create a Rebate Program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e63 ">Rebate Management Admin permission set</td>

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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10272e125">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10272e128">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">Name of the program.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">
                  <p>Status of the program.</p>
                  <ul>
                    <li>Draft</li>

                    <li>Active</li>

                    <li>Inactive</li>

                  </ul>
                  <p style="margin-bottom:0;">A program is created in Draft status. To calculate payouts, set the program
                    status to Active.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Start Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">Start date of the program. Transactions with an activity date before the
                  start date aren’t considered for payout calculations.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">End Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">End date of the program. Transactions with an activity date after the end
                  date aren’t considered for payout calculations.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Frequency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">
                  <p>Frequency for generating payout periods.</p>
                  <ul>
                    <li>Monthly: Payouts are generated at the end of each month.</li>

                    <li>Quarterly: Payouts are generated at the end of each quarter.</li>

                    <li>Biannually: Payouts are generated every six months.</li>

                    <li>Annually: Payouts are generated at the end of a year.</li>

                    <li>Program Start and End Date: Payouts are generated at the end of the
                      program duration.</li>

                    <li>Custom Periods: Payouts are generated based on the manual cadence defined
                      by the user.</li>

                    <li>On Demand: Payouts are manually processed when partners submit
                      claims.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Payout Calculation Days</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">The number of days after the payout period’s end date when the payout is
                  settled. The application calculates payouts at regular intervals between the
                  period’s start date and payout calculation date. Calculations for a period stop
                  on its payout calculation date.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Transaction Grace Days</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">The number of days beyond a payout period’s end date until when members can
                  submit transactions. The value must be less than the payout calculation
                  days.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Link to Program Details</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">Optionally, add a link to the program details and share it with members
                  using the Experience Cloud site.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">Optionally, describe the program.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Program Reference Number</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">Optionally, specify a reference number. For a ship and debit program,
                  members can submit claims against this reference number.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e125 ">Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10272e128 ">
                  <p>Type of the program.</p>
                  <ul>
                    <li>Standard Rebates</li>
                    <li>Ship and Debit</li>
                  </ul>
                  <p style="margin-bottom:0;">To create a rebate program, select the Standard Rebates
                    type.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

A company creates a rebate program, New Partner Relationships Program, for their new partners. The program runs from January 1, 2022, to December 31, 2022, and payouts are settled monthly. All eligible transactions in a month qualify for payouts and get aggregated at regular intervals.

Five days after the end of each month, final payout calculations are processed for the previous month’s transactions. With a grace period, members can submit claims and invoices two days after the end of each month. For example, the payout for Jan 2021 processes all transactions from Jan 1 until Feb 2, and the payout is finalized on Feb 5.

#### See Also

- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")
- [View Aggregated Payout Information](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_view_aggregated_payout_information.htm&release=264.0.0&type=5 "Payouts are calculated for each record in the aggregate object. The admin can either use the default Rebate Member Product Aggregate object to store aggregate records, or create a custom object for the purpose. The aggregate values get updated each time a Data Processing Engine is run to process the transactions as defined in a rebate type. Track the aggregate records to view the total transaction quantity, total transaction amount, and other details for each rebate type for a member in a specific payout period.")
- [View Program Member Payout Details](https://help.salesforce.com/s/articleView?id=xcloud.users_rebates_program_member_payout.htm&release=264.0.0&type=5 "After an admin configures the payout calculation schedule, payouts are calculated and created as Rebate Program Member Payout records. Rebate payouts are created in the Program Rebate Type Payout Source, Program Rebate Type Payout, and the Rebate Program Member Payout objects. Program managers can also view the payout details in the Member Payouts related list of Rebate Program Payout Period records.")
- [Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_run_rebate_program_example.htm&release=264.0.0&type=5 "This example shows how an automotive company creates a rebate program to reward its partners in the AMER and LATAM regions.")