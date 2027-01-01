---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 597e8d08fea273dd5ac891683a842d1572dca97c0d90366fbdc8c9008aa52ec3
title: Activate a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_activate_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_activate_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c1a409fab20710789fbb7f412a09b1d1838eb2c34819e5bcf02e68c4529457
description: Activate a rebate program to start the calculation of payouts for the enrolled members. To activate a rebate program, ensure the associated rebate types, members, and benefits are active.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Activate a Rebate Program

Activate a rebate program to start the calculation of payouts for the enrolled members. To activate a rebate program, ensure the associated rebate types, members, and benefits are active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

1. Open the record of the rebate program that you want to activate.
2. On the header of the rebate program, click **Edit**.
3. Change the status from Draft to Active, and save your changes.

Optionally, use an approval workflow using Salesforce standard approval mechanisms to change the status to Active automatically.

#### See Also

- [Prepare to Create an Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&type=5&language=en_US)
- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")