---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 351640ab06a2a74a153ab2dd097bbdb8d332cdf412f2d08cf0568070121632f3
title: Considerations for Payout Periods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_considerations_payout_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_considerations_payout_periods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e86125154b958a70ec406b76b0fb2b0c8320e479e058cf16fa28e104533dc35e
description: Review these considerations when you define payout periods for a rebate program.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Considerations for Payout Periods

Review these considerations when you define payout periods for a rebate program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

- If the payout frequency of the rebate program is Custom, you can’t generate payout periods automatically. Create each payout period with start and end dates of your choice.
- You can’t generate payout periods automatically when a rebate program is in Active status. However, you can create payout periods manually.
- The names of the generated payout periods are shown in the Frequency Fiscal Year format. For monthly, quarterly, and yearly programs, the names of the periods are according to the program’s frequency and fiscal year of your org. For biannual programs, the names are according to the period start and end dates.
- Total Approved Amount, Total Rejected Amount, and Number of Member Payouts are read-only fields. The application auto-populates the values in these fields based on the transactions in an active payout period. These fields are derived and computed via SOQL at sync time. Syncing this object via a Data Manager connection can result in a QUERY\_TIMEOUT error in orgs with large data volumes (~25,000+ records). See [Considerations and Limitations for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.rebates_limits.htm&type=5&language=en_US).
- When you create a payout period, the Last Calculation Date and Payout Amount fields aren't populated. You can view these details when the payout is calculated for the period. The application updates the payout amount whenever the scheduled flow runs.