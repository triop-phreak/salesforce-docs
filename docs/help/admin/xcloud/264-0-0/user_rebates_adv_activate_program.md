---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96fe05e3a57bbf34c79a0868fc12adbab644a2285d469f484c9e38a0b649c170
title: Activate a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_activate_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_activate_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edb3e27d869d61403831a5a12d803131ca5b15077e012ddb7528ec2d5c1d71f1
description: Activate an advanced rebate program to start the calculation of accruals and payouts for the enrolled members. To activate a rebate program, ensure the associated rebate types, members, and benefit tiers are in Active status.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Activate a Rebate Program

Activate an advanced rebate program to start the calculation of accruals and payouts for the enrolled members. To activate a rebate program, ensure the associated rebate types, members, and benefit tiers are in Active status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

1. Open the record of the rebate program that you want to activate.
2. On the header of the rebate program, click Edit.
3. Change the status from Draft to Active, and save your changes.

Optionally, use a Salesforce standard approval process to automate the status change to Active. For Advanced programs, this ensures that the finance team has reviewed the independent accrual and payout frequencies before the Data Cloud engine begins processing high-volume transactions.