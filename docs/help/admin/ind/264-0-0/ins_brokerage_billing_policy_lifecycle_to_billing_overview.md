---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a99eb85a6387f59791f723962712dfa29b49f8173a9ad41ab50e30a6f5f581
title: Policy Lifecycle to Billing Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_policy_lifecycle_to_billing_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_policy_lifecycle_to_billing_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc3a28e092bd0cde757d57751b527a292f7869b69d818ff30418a0068f3385e5
description: Financial Services Cloud Insurance Brokerage (FSC IB) supports an end-to-end flow that connects insurance policy management with billing, payments, and financial posting.s
products:
  - Insurance
release: "264"
---
# Policy Lifecycle to Billing Overview

Financial Services Cloud Insurance Brokerage (FSC IB) supports an end-to-end flow that connects insurance policy management with billing, payments, and financial posting.s

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

CSRs or Account Managers create insurance policies and their underlying structure, such as assets, participants, coverages, and surcharges. Billing behavior is configured on the policy using Insurance Policy Billing Information, which defines how and when charges are billed.

Policy lifecycle events, such as issuance, renewals, endorsements, and cancellations, are triggered using native FSC IB lifecycle services. These services handle versioning, proration, and aggregation, and automatically generate Insurance Policy Transactions and Transaction Details, which bridge policy data and billing.

Billing teams generate invoices on demand or through scheduled runs. The system creates billing schedules that control invoice timing and amounts. When invoices are posted, payment schedules are created and processed to collect and apply payments.

As billing and payments progress, accounting entries are automatically created in the subledger based on configured finance rules, supporting reconciliation and financial reporting.