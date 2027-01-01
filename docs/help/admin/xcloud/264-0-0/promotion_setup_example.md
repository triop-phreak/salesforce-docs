---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f6f71d35b94d612953c2cc1d73c40c2d8564fbee2eadf2c0aac0cf5e2968e1c
title: Examples of Promotion Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3aa700ef472018db57973acd0034a2b1e48f6cca18a2a2d5c028becc3ffa6e6
description: Here are two examples of loyalty program processes. One of them processes Accrual-type transactions and the other one processes Redemption-type transactions.
products:
  - Loyalty Management
release: "264"
---
# Examples of Promotion Setup

Here are two examples of loyalty program processes. One of them processes Accrual-type transactions and the other one processes Redemption-type transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

- **[Credit Points for Member Accruals (Example)](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_example_two.htm&release=264.0.0&type=5)**  
    The program manager of Cloud Kicks Inner Circle has set up a loyalty program process that processes Accrual type transactions in real time. The process must credit points to the member's points balance and update the member's usage of a cumulative promotion if the promotion is associated with the transaction journal. If the member reaches the promotion's target, points must be credited to the member.
- **[Debit Points for Member Redemptions (Example)](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_example_one.htm&release=264.0.0&type=5)**  
    The program manager of Cloud Kicks Inner Circle has set up a loyalty program process that processes Redemption type transactions in real time. The process must debit points from the member's points balance and issue a voucher if members buy a promoted product.