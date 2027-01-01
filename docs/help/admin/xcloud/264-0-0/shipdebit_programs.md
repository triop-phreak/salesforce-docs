---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 553f5a0f08f0198efe887ea56c17ffe565c10310503f09e6da94ad18efe2db47
title: Create a Ship and Debit Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eef1b544135ad6257c3e60802f5cbd62b536f8d137f2e592015753f42296c0a
description: Rebate program managers can create a ship and debit rebate program to create a scalable, streamlined incentive structure for special prices and discounts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create a Ship and Debit Program

Rebate program managers can create a ship and debit rebate program to create a scalable, streamlined incentive structure for special prices and discounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Ship and Debit Process Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10014e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10014e63 ">To create a Ship and Debit Program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10014e63 ">Ship and Debit Process Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that your Salesforce admin added the Program Reference Number and Type fields to the Rebate Program page layout.

1. From the App Launcher, find and select **Rebate Programs**.
2. Click **New**.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d10014e111-option">Field</th>

            <th style="vertical-align:bottom;text-align:left;" id="d10014e111-desc">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e124">Name</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e124">Name of the program.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e133">Status</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e133">Status of the program.<ul>
                <li>Draft</li>
                <li>Active</li>
                <li>Inactive</li>
              </ul>
              A program is created in Draft status. To process claims, set the program status to
              Active.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e150">Start Date</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e150">Start date of the program. Claims with an activity date before the start date aren’t
              considered for payout calculations.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e159">End Date</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e159">End date of the program. Claims with an activity date after the end date aren’t
              considered for payout calculations.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e169">Frequency</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e169">
              <p>Frequency for generating payout periods.</p>
              <ul>
                <li>Monthly: Payouts are generated at the end of each month.</li>

                <li>Quarterly: Payouts are generated at the end of each quarter.</li>

                <li>Biannually: Payouts are generated every six months.</li>

                <li>Annually: Payouts are generated at the end of a year.</li>

                <li>Program Start and End Date: Payouts are generated at the end of the program
                  duration.</li>

                <li>Custom Periods: Payouts are generated based on the manual cadence defined by the
                  user.</li>

                <li>On Demand: Claims are processed on-demand when they are submitted by the partners.</li>

              </ul>

              <p>Select <strong class="uicontrol">On Demand</strong> when the type of the rebate program is Ship and
                Debit.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e212">Transaction Grace Days</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e212">The number of days beyond the end date of the program until when partners can submit
              claims.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e221">Link to Program Details</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e221">Optional field to add a link to the program details and share the link with partners
              using the Experience Cloud site.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e230">Description</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e230">Optional field to describe the program.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e239">Program Reference Number</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e239">User-defined reference number of the ship and debit program. Partners submit ship and
              debit claims against this reference number.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d10014e111-option" id="d10014e248">Type</th>

            <td style="vertical-align:top;" headers="d10014e111-desc d10014e248">Type of the program.<ul>
                <li>Standard Rebates</li>
                <li>Ship and Debit</li>
              </ul>
              <p>To create a ship and debit rebate program, select the Ship and Debit
                type.</p>
            </td>

          </tr>
        </tbody></table>
4. Save your changes.
    
    ![A rebate program of the type Ship and Debit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/shipdebit_program.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example A manufacturer creates a ship and debit rebate program for their partners in the semiconductor industry. Here’s how they create the program.

- Name: Semiconductor Industry Ship and Debit Program
- Status: Draft
- Start Date: January 1, 2024
- End Date: December 31, 2024
- Frequency: On Demand
- Link to Program Details: https://shipdebitprogramhome.com/semiconductorindustryprogram
- Description: A ship and debit rebate program for our partners in the semiconductor industry.
- Program Reference Number: SDSEMIA2024
- Type: Ship and Debit