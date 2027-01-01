---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4806537559a302c3fe6204a929315b16fd49d4ba20063a3e58e8738a7da65090
title: Default Transaction Amount Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_general_ledger_account_assignment_rules_default_transaction_amount_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_account_assignment_rules_default_transaction_amount_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56195718141d97b8bf3ff09f4ceb47ba95949bbac11f2dbb4b46eed5033a08f4
description: If you don't select a transaction amount field when defining the criteria, the default transaction amount field is populated as the credit or debit amount in transaction journals.
products:
  - Revenue Cloud
release: "264"
---
# Default Transaction Amount Fields

If you don't select a transaction amount field when defining the criteria, the default transaction amount field is populated as the credit or debit amount in transaction journals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

These fields are considered as the default transaction amount fields:

 
| Transaction Type | Transaction Amount Field Label |
| --- | --- |
| Invoice | Total with Tax |
| Invoice Line | Charge Amount |
| Invoice Line Tax | Tax Amount |
| Credit Memo | Total with Tax |
| Credit Memo Line | Charge Amount |
| Credit Memo Line Tax | Tax Amount |
| Credit Memo Line Invoice Line | Amount |
| Credit Memo Invoice Application | Amount |
| Payment | Amount |
| Payment Line Invoice | Amount |
| Payment Line Invoice Line | Amount |
| Refund | Amount |
| Refund Line Payment | Amount |
| Debit Memo Line | Charge Amount |