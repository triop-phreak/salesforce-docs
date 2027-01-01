---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9178f2829a80df16a197c4994413af5e8915cbb5b96ad146f81a35d4e8172ad
title: Create General Ledger Account Assignment Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_assignment_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_assignment_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a66af0f0dceae5b71729983ba0bcabe98bc7c5afe69fb3e2fa1cccabffc803d
description: General Ledger Account Assignment Rules determine how transaction journals are posted to the correct general ledger (GL) accounts. These rules define when a journal entry is created, which transaction amount is used, and which debit and credit accounts are assigned based on configurable criteria.
products:
  - Insurance
release: "264"
---
# Create General Ledger Account Assignment Rules

General Ledger Account Assignment Rules determine how transaction journals are posted to the correct general ledger (GL) accounts. These rules define when a journal entry is created, which transaction amount is used, and which debit and credit accounts are assigned based on configurable criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

You can create and use General Ledger Account Assignment Rules, also referred to as journal entry rules, to automate GL postings.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example : Assigning GL Accounts for a Posted Invoice

Consider a policy that is fully billed on a single invoice with the following details:

- One invoice line with a premium amount of $1,000
- Invoice date of January 8
- Legal entity: US

When the invoice is posted, the premium amount must be reflected in the appropriate receivable and payable accounts in the general ledger. Using General Ledger Account Assignment Rules, you can define this behavior as follows:

- Trigger condition: Invoice status equals Posted
- Source amount: Charge Amount from the Invoice Line
- Debit account: 1210 - Premium Receivable
- Credit account: 2110 - Accounts Payable
- Applicability criteria: Legal Entity equals US

When the invoice transitions to the Posted status, the system automatically generates a journal entry for $1,000, debiting the Premium Receivable account and crediting the Accounts Payable account. This journal entry accurately represents the financial impact of the posted invoice