---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba6ab938fae04f2f64da32f3ab1813b473b4806ce176a96874655ff72b6e1d15
title: Track Stock Rotation Incentive Payouts and Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_track_payout_and_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_track_payout_and_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b02b6cd0bfdf0a14e1758df55ee2e51f72ae92b176a4a8351dc724f0cd4b952
description: Monitor the financial impact of your stock rotation programs and track how credits are disbursed across your partner network. By using automated snapshots, you can maintain a clear audit trail of all return and scrap payouts for financial reporting and reconciliation.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Track Stock Rotation Incentive Payouts and Usage

Monitor the financial impact of your stock rotation programs and track how credits are disbursed across your partner network. By using automated snapshots, you can maintain a clear audit trail of all return and scrap payouts for financial reporting and reconciliation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21680e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21680e63 ">To track Stock Rotation Incentive payouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21680e63 ">Stock Rotation Claim Analyst User </td>

          </tr>
        </tbody>
      </table>

Once a claim is generated, the system automates the movement of data from the execution record to your financial ledgers. The system generates a claim record for each approved execution line item, calculating the final credit based on the Claimable Quantity and unit price.

Use these objects to manage and audit your stock rotation financials:

- Rebate Claim: The formal request for payment or credit. The Stock Rotation Execution Item references the Rebate Claim. You can also view these items in the Partner Unsold Inventory related list.
- Debit Ledger: (Scrap Only) Records the inventory value reduction. Creating a Debit Ledger entry directly updates the associated Partner Unsold Inventory (PUI) record to reflect the scrap loss.

To view individual claims:

- From the Stock Rotation Execution record, navigate to the Related tab.
- View the Rebate Claims related list to see all claims generated for this cycle.
- Click a Claim ID to view the status, payout amount, and associated product details.

To view aggregate partner payouts:

- Navigate to the Rebate Program Member record.
- Review the Rebate Payout Snapshots related list.
- Use the Source Type filter to isolate "Stock Rotation" payouts from other rebate types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Because Stock Rotation data is stored in standard objects, you can use Salesforce Reports and Dashboards to visualize key metrics:

- Total Spend by Rotation Method: Compare the costs of returns versus scrap requests.
- Budget Burn Rate: Monitor how quickly partners are exhausting their allocated rotation budgets.
- Inventory Velocity: Track which products are most frequently being rotated out of partner stock.

To ensure reporting accuracy, verify that your Data Processing Engine (DPE) runs are scheduled to sync the latest claim data to your snapshots.