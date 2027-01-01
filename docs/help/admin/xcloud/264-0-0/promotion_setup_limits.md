---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e0802dc1def38b8b3a5eb62bd7e66151a1c713afab52edd56346569101aa247
title: Considerations for Using Promotion Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7bfc4357671194f3011c94d296a679e7911b321ee614dab0e271cfebd7ff057
description: Here are a few things to keep in mind while using Promotion Setup.
products:
  - Loyalty Management
release: "264"
---
# Considerations for Using Promotion Setup

Here are a few things to keep in mind while using Promotion Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

- Loyalty program processes can process transactional, nontransactional, and tier processing, business API tasks.
- A loyalty program process can have a maximum of 200 active rules.
- Three and a half million transaction journals can be processed per hour.
- A maximum of 500,000 API calls can be made per hour.
- Loyalty program processes ignore custom validation rules that you have added to objects while processing records and data.
- The Transaction Journal Execution API and Batch Management jobs can't execute processes that consist of rules with the Redeem Voucher action when the transaction journals provided as input are associated with members who cumulatively have more than 10,000 vouchers in the Issued status.